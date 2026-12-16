---
name: identidade-visual-feira-preta
description: Identidade visual do Instituto Feira Preta (IFP) para apresentações, decks, relatórios, dashboards e gráficos. Use SEMPRE que o usuário pedir algo "com a identidade visual da Feira Preta", "no padrão Feira Preta/IFP", ou qualquer apresentação, slide ou material visual do Instituto Feira Preta / Embaixada Preta. Referência oficial do usuário: o deck "Orçamento IFP 2027 — projeções e cenários" (artifact "Projeção de Caixa 2027 — Cenários").
---

# Identidade visual — Instituto Feira Preta

Fonte da verdade (confirmada pelo usuário em 16/12/2026): o deck
**"Projeção de Caixa 2027 — Cenários"** (o usuário chama de "Orçamento IFP 2027
projeções e cenários"), artifact slug `f6e6b050-48ea-4e6c-8e1c-d54699b4c474`,
https://claude.ai/artifact/XVKzTLWXpmtVLJ2Jd4Grpb.

NÃO usar a paleta azul-marinho/laranja (#12263F, #E8892B, Space Grotesk/Inter) do
deck "Análise Financeira 2020–2030" de novembro: o usuário rejeitou essa.
Em caso de dúvida, releia `project/deck.css` do artifact de referência.

## Paleta

| Token | Hex | Uso |
|---|---|---|
| `--gd` verde-escuro | `#041F18` | fundo de slides escuros (capa, conclusão), texto principal no claro |
| `--pan` verde-painel | `#0C3026` | cartões/cabeçalho de tabela sobre fundo escuro |
| `--gm` verde-médio | `#1F5C3F` | barras/séries "neutras" ou positivas |
| `--or` laranja Feira Preta | `#F75606` | títulos (h2), destaques, tags, filetes, série em foco |
| `--cr` creme | `#FEFDF9` | fundo dos slides de conteúdo; texto sobre escuro |
| `--tint` areia clara | `#F1ECDE` | cartões KPI, trilhos de barras, cabeçalho de tabela no claro |
| `--sd` areia | `#B5AA82` | apoio |
| `--txt` | `#3E4A45` | texto corrido |
| `--mut` | `#55665F` / `#6B756F` | rótulos, eixos, rodapé, cabeçalho |
| `--capd` | `#A9BDB4` | texto secundário sobre fundo escuro |
| `--rule` | `#E2DCCB` | linhas de grade e divisórias no claro |
| `--bad` vermelho | `#B42318` | valores/saldos negativos |

Regras de cor em gráficos: positivo = verde `#1F5C3F`, negativo = vermelho `#B42318`,
item destacado/cenário proposto = laranja `#F75606`. Rótulos de dados em `#041F18`.

## Tipografia (Google Fonts)

- **Títulos, números grandes, tags:** Fjalla One (substituto de Franklin Gothic Demi Cond), peso 400.
  `https://fonts.googleapis.com/css2?family=Fjalla+One&display=swap`
- **Texto:** Libre Franklin 300/400/600 (substituto de Franklin Gothic Book).
  `https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@300;400;600&display=swap`
- Pilhas CSS: `'Franklin Gothic Demi Cond','Fjalla One','Arial Narrow',Arial,sans-serif` e
  `'Franklin Gothic Book','Libre Franklin',Arial,sans-serif`.
- Tamanhos (slide 1920×1080): h2 64px laranja; capa 72px CAIXA ALTA centralizada; texto 28–32px;
  KPI 60–64px; rótulos/rodapé 24px.

## Estrutura de slides

1. **Capa** (`section.dark`, padding 0): foto de fundo em tela cheia
   (`/_blob/...` rosto em close, tons escuros) + véu `rgba(4,31,24,.55)` + logotipo FEIRA PRETA
   branco centralizado (600×348 em left 660, top 170) + título em CAIXA ALTA Fjalla One 72px
   centralizado abaixo do logo. Ver `assets/cover-exemplo.html`.
   - Assets no artifact de referência: foto `76e24dd922de21f56a2b87a71fa4d51f` (jpeg),
     logo `d90341578169f3de6a4cb86993c6f18c` (png). Para um novo artifact, copie-os com
     `copy_asset` (from = slug de referência) e use as URLs retornadas.
2. **Slides de conteúdo** (fundo creme): cabeçalho fixo no topo
   `<div class="hdr"><p>FEIRA PRETA · FINANCEIRO · ORÇAMENTO 2027</p><p class="tag">TEMA</p></div>`
   (esquerda cinza 24px espaçado; direita tag laranja Fjalla One). Título h2 laranja que é a
   conclusão do slide (frase com o número). Coluna de KPIs com filete laranja de 3px no topo +
   gráfico à direita. Rodapé/fonte em 24px cinza no canto inferior esquerdo; número da página à direita.
3. **Slide de conclusão / ações / comparativo** (`section.dark`): fundo `#041F18`, h2 laranja,
   cartões `#0C3026` com borda superior laranja 6px, numeração em laranja, tabela com cabeçalho
   `#0C3026`, diferenças em laranja, frase-síntese com barra laranja à esquerda.

## Estilo

- Clean & clear: uma mensagem por slide, título = conclusão, poucos elementos, muito respiro (margens 128px).
- Barras horizontais com cantos 6–8px; sem sombras, sem gradientes (exceto o véu da capa).
- Números em formato brasileiro (R$ 1,81 mi; R$ 306,9 mil; −R$ 2.158.920 com sinal de menos "−").
- Notas do apresentador em `<aside>` com valores exatos e premissas.
- Sempre citar a fonte (planilha/aba/data) no rodapé.
- Nunca inventar números: se faltar dado, perguntar ao usuário.

## Arquivos de apoio

- `assets/deck.css` — CSS compartilhado pronto para um deck Slides (classes `hdr`, `tag`, `cover-*`,
  `k`, `kcol`, `row`, `chart`, `note`, `foot`, `takeaway`, `table.cmp`).
- `assets/cover-exemplo.html`, `assets/slide-conteudo-exemplo.html`, `assets/slide-escuro-exemplo.html` —
  exemplos (deck "IFP 2027 — Custos fixos e cenário de corte", slug `037a8407-0970-400c-a37c-03a09c6c10d6`).
- No `deck.json`, declarar em `faces` as fontes Fjalla One e Libre Franklin (hrefs acima).

Para Excel/PowerPoint/Word fora de artifacts: usar as mesmas cores (hex acima) e as fontes
Franklin Gothic (ou Arial Narrow/Arial como fallback).
