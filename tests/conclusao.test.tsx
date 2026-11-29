import { expect, test } from 'claude-code/testing'

test('mostra a data de conclusão abaixo da resposta e no /conclusoes', async ($, on) => {
  on('clock.now', () => ({ value: Date.UTC(2026, 10, 29, 17, 5, 9) }))
  on('turn.complete', () => ({ text: 'resposta' }))

  const r = await $.turn.complete({ answer: 'resposta', durationMs: 65_000, isAborted: false, turnId: 't1', reason: 'completed' } as never)
  expect((r as { text: string }).text).toBe('✅ Concluída em 29/11/2026 às 14:05:09 (duração 1m 5s)')

  const cmd = await $.command.run({ command: 'conclusoes', args: '' } as never)
  expect((cmd as { text: string }).text).toContain('1. ✅ Concluída em 29/11/2026 às 14:05:09')
})
