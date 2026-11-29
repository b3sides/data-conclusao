import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

import type { Conclusao } from '../types'

// Horário de Brasília (UTC-3, sem horário de verão desde 2019).
const OFFSET_HORAS = -3

const history = atom({ plugin: 'data-conclusao', key: 'history' } as const, [], {
  shape: 'history-1',
})

const dois = (n: number) => String(n).padStart(2, '0')

export const formatar = (ms: number): string => {
  const d = new Date(ms + OFFSET_HORAS * 3_600_000)
  return (
    `${dois(d.getUTCDate())}/${dois(d.getUTCMonth() + 1)}/${d.getUTCFullYear()} ` +
    `às ${dois(d.getUTCHours())}:${dois(d.getUTCMinutes())}:${dois(d.getUTCSeconds())}`
  )
}

const duracao = (ms: number): string => {
  const s = Math.round(ms / 1000)
  return s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${s % 60}s`
}

const linha = (c: Conclusao): string =>
  `${c.isAborted ? '⏹ Interrompida em' : '✅ Concluída em'} ${formatar(c.at)} (duração ${duracao(c.durationMs)})`

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'conclusoes',
      description: 'Lista as datas de conclusão das tarefas desta sessão',
    })
    return next(e)
  })

  on('command.run', { command: 'conclusoes' }, async $ => {
    const list = await read($, history)
    if (list.length === 0) return { text: 'Nenhuma tarefa concluída ainda nesta sessão.' }
    return { text: list.map((c, i) => `${i + 1}. ${linha(c)}`).join('\n') }
  })

  // Ao fim de cada tarefa (turno principal), grava a data e a mostra
  // logo abaixo da resposta do Claude.
  on('turn.complete', async ($, e, next) => {
    const result = await next(e)
    if (e.agentId !== undefined) return result

    const c: Conclusao = { at: await $.clock.now(), durationMs: e.durationMs, isAborted: e.isAborted }
    await update($, history, list => [...list, c].slice(-500))
    $.ui.status(`Última tarefa: ${formatar(c.at)}`)

    return { text: linha(c) }
  })

  // Faixa acima do prompt com a última conclusão.
  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const list = await read($, history)
    const last = list[list.length - 1]
    if (e.props.hasSurvey || last === undefined) return next(e)

    const { Box, Text } = $.ui.resolve(e)
    return (
      <Box>
        <Text dimColor>Última tarefa {last.isAborted ? 'interrompida' : 'concluída'} em {formatar(last.at)}</Text>
      </Box>
    )
  })
}
