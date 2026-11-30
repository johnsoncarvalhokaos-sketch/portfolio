# Análise: juanabrigo.com

Fonte: https://juanabrigo.com/ (home e artigo "Beyond the Wrapper"), capturada em 30/11/2026.
Screenshots em `references/juanabrigo/`.

Legenda: **[medido]** = lido do CSS computado via Playwright. **[estimado]** = olho no screenshot.

`references/notas.md` ainda não existe. Esta análise não foi cruzada com as suas notas.

**Estilo em poucas palavras:** mínimo, escuro, tipográfico, uma página só, sem enfeite.
**Estilo de UI:** Minimal tipográfico ("dead simple site"), dark mode, sem influência secundária.

## 1. Estratégia

- **Intenção:** a página inteira cabe em uma tela (altura total 900px em 1440 **[medido]**). Quem é, o que pensa (artigos), onde achar. Nada de cases visuais.
- **Público:** pares técnicos e recrutadores que leem. O texto é o produto.
- **Direção visual:** um único acento (círculo azul), uma única fonte, uma única coluna. A confiança vem da ausência de esforço visível.
- **O que comunica:** senioridade por síntese. "20 anos" em um parágrafo, sem lista de empresas, sem logos.

## 2. Estrutura

### Home (ordem)
1. Círculo azul de 48px (é o link para a home, funciona como logo).
2. Parágrafo de apresentação, 5 linhas, texto principal.
3. Parágrafo pessoal (música, fotografia) em cinza.
4. Links sociais em pílulas (LinkedIn, Instagram, X).
5. "Articles": rótulo cinza + linha divisória + lista de 4 artigos (título à esquerda, "N min read" à direita).
6. Footer: ano + ícone de grade, com divisória acima.

### Artigo
1. Círculo azul.
2. H1 32px, data abaixo em cinza (formato 02.03.26).
3. Subtítulo 20px em cinza.
4. Corpo em parágrafos curtos, H2 24px para seções, blocos de código em card `#24292E`.

### Grid **[medido]**
- Uma coluna de **560px**, centralizada (x = 440 em 1440). Sem grid de colunas.
- Mobile 390: mesma coluna, margem lateral `20px` **[estimado]**.
- Topo: conteúdo começa em y = 80 (círculo) **[medido]**.

### CTAs
Nenhum botão. As únicas ações são as pílulas sociais e os títulos de artigo.

## 3. Elementos visuais

### Cores **[medido]**
| Papel | Valor | Contraste sobre `#131313` |
|---|---|---|
| Fundo | `#131313` | |
| Texto principal | `#E6E6E6` | 14,9:1 |
| Texto secundário | `rgba(230,230,230,0.6)` = `#929292` | 6,0:1 |
| Fundo de pílula | `rgba(230,230,230,0.04)` | |
| Divisória | `1px solid rgba(230,230,230,0.08)` | |
| Acento (círculo) | `#182EF6` | não é usado em texto |
| Fundo de bloco de código | `#24292E` | |

Escala de cinza construída com **um único cinza (`#E6E6E6`) em opacidades** (100%, 60%, 8%, 4%). O único croma da página é o círculo azul: bem menos de 1% da tela **[estimado]**.

### Tipografia **[medido]**
- **Família:** Inter 400. Um peso só no site inteiro.
- **Tracking:** `normal`.

| Estilo | Tamanho / entrelinha | Cor |
|---|---|---|
| Corpo, links, lista de artigos | 16 / 24 (1,5) | `#E6E6E6` |
| Parágrafo secundário, rótulo "Articles", "N min read", data | 16 / 24 | 60% |
| Subtítulo do artigo | 20 / 28 (1,4) | 60% |
| H2 do artigo | 24 / 32 (1,33) | `#E6E6E6` |
| H1 do artigo | 32 / 35,2 (1,1) | `#E6E6E6` |

- Escala: 16, 20, 24, 32. Um peso. Hierarquia por **tamanho e opacidade**.
- **Home com `text-align: justify`** e `hyphens: manual` **[medido]**. Em 390 isso abre rios visíveis ("move  comfortably  between  strategy"). No artigo o texto volta a ser alinhado à esquerda.
- Medida: 560px com 16px dá ~70 caracteres por linha. Ideal para leitura.

### Ícones e imagens
- Nenhuma imagem de conteúdo na home. Só o círculo e um ícone de grade de 14 × 11px no footer.
- Artigo: sem imagens; blocos de código com syntax highlight (paleta GitHub Dark).

### Espaçamento e alinhamento
- Base de 8px **[estimado]**: pílula com `padding: 4px 24px`, footer `16px 0`, gap entre pílulas 8px.
- Ritmo vertical **[estimado a partir do screenshot]**: círculo para texto ~48px, entre parágrafos ~32px, parágrafo para pílulas ~48px, pílulas para "Articles" ~76px, itens da lista a cada 48px.
- Artigo: entre parágrafos ~32px, antes de H2 ~64px.

## 4. Detalhes

- **Raios [medido]:** `9999px` (pílulas e círculo), `10px` (blocos de código). Nada mais.
- **Sombras:** nenhuma.
- **Bordas:** uma divisória de 1px a 8% de opacidade. Quase invisível, só organiza.
- **Pílulas:** 32px de altura, fundo a 4% de branco. Hover: texto cai para 60% **[medido no screenshot]**.
- **Lista de artigos:** hover escurece o título para 60%, sem sublinhado e sem mudança de fundo.
- **Motion:** nenhuma transição ou animação declarada **[medido]**. Hover é instantâneo. Também não há regra `prefers-reduced-motion`, porque não há nada para reduzir.
- **Foco:** não verifiquei estilo de foco por teclado.

## Pelos 10 princípios

- **Acerta**
  - **Minimalismo:** uma fonte, um peso, uma coluna, uma cor de acento. Cada elemento sobrevive a "isso precisa existir?".
  - **Sustentabilidade:** página de 900px, uma fonte, zero imagens. Carrega instantâneo e não gasta atenção.
  - **Longevidade:** nada nele depende de tendência. Daqui a 5 anos continua correto.
  - **Honestidade:** sem adjetivos de marketing, sem números de vaidade.
- **Pode melhorar**
  - **Leitura:** `text-align: justify` sem hifenização cria rios, principalmente em 390. Alinhar à esquerda.
  - **Hover que apaga:** o link fica *mais fraco* no hover (100% para 60%). Isso comunica desabilitado, não clicável. Melhor manter o contraste e adicionar sublinhado.
  - **Para um portfólio de designer:** funciona para um engenheiro que escreve. Para cases de produto, falta onde mostrar trabalho visual.

## Pontos de atenção contra as convenções travadas

- **Fundo escuro:** o projeto trava "base clara". Levar a **lógica** (neutro único em opacidades, um acento só), não o modo escuro. No claro, o equivalente seria `#121212` em 100% e ~60% sobre off-white, checando AA.
- **Acento único e mínimo:** o círculo azul é exatamente o papel que o `#3DD464` pode ter aqui (marca/identidade, fora do texto). Ele ocupa bem menos de 5%.
- **Fonte:** Inter em um peso. O projeto usa PP Neue Montreal + Satoshi. Levar a disciplina de pesos, não a família.
- **Sem motion:** não conflita com nada. Mostra que dá para ter qualidade sem animação.

## Para o repertório

1. **Um neutro, várias opacidades.** Texto, secundário, divisória e fundo de pílula saem do mesmo `#E6E6E6` em 100, 60, 8 e 4%. Por que funciona: harmonia garantida, porque todos os cinzas são da mesma família, e menos tokens para manter.
2. **Coluna única de 560px para leitura.** ~70 caracteres por linha em 16px. Por que funciona: é a medida clássica de leitura confortável, e o layout não precisa de grid para parecer organizado.
3. **Lista com meta alinhada à direita (título à esquerda, "8 min read" à direita).** Por que funciona: lê como sumário de livro. Serve para o archive: projeto à esquerda, ano ou empresa à direita.
4. **Acento como identidade, não como decoração.** O círculo azul é o logo e o único croma. Por que funciona: a cor ganha significado porque aparece em um único lugar.
5. **Divisória a 8%.** Organiza sem pesar. Por que funciona: separa seções sem criar uma "caixa", mantendo a página aberta.
