# data-conclusao

Inclui no fim de cada tarefa sua data de conclusão.

Mod para o Claude Code que mostra a data e a hora em que cada tarefa termina.
Mod para o Claude Code que mostra a data e a hora em que cada tarefa termina.

- Abaixo de cada resposta do Claude aparece uma linha como `✅ Concluída em 29/11/2026 às 14:05:09 (duração 1m 5s)` (ou `⏹ Interrompida em …`).
- Acima do prompt fica uma faixa com a última conclusão, e a barra de status mostra `Última tarefa: …`.
- O comando `/conclusoes` lista todas as conclusões da sessão.

O horário segue o fuso de Brasília (UTC-3). Para outro fuso, mude a constante `OFFSET_HORAS` em `hooks/register.tsx`.

## Instalação

No prompt de uma sessão do Claude Code no terminal:

```
/plugin install data-conclusao --marketplace b3sides/data-conclusao
```

Responda `y` para adicionar o marketplace e escolha o escopo de usuário (user) para que o mod fique ativo em todas as sessões.

Pelo shell:

```
claude plugin install data-conclusao --marketplace b3sides/data-conclusao
```

No app desktop, onde `/plugin` não está disponível: clique em + ao lado da caixa do prompt, depois em Plugins, Add marketplace com `b3sides/data-conclusao` e, por fim, Add plugin.
