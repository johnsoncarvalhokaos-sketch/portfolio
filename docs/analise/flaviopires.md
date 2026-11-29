# Análise: flaviopires.co

Fonte: https://www.flaviopires.co/ (home e case iFood), capturada em 29/11/2026.
Screenshots em `references/flaviopires/`.

Legenda: **[medido]** = lido do CSS computado via Playwright ou amostra de pixel. **[estimado]** = olho no screenshot.

`references/notas.md` ainda não existe. Esta análise não foi cruzada com as suas notas; a seção "Pontos de atenção" marca onde ela já bate com as convenções travadas do projeto.

**Estilo em poucas palavras:** editorial, silencioso, preciso, confiante, branco.
**Estilo de UI:** Modern Minimal editorial (Swiss), com toques de motion "cinematográfico" (blur reveal, intro em tela escura).

## 1. Estratégia

- **Intenção:** deixar o trabalho e a voz falarem. Quase nada compete com o texto de apresentação e as capas dos cases.
- **Público:** recrutadores e líderes de design. A home responde em 5 segundos "quem é, onde está, onde esteve" (Itaú, iFood) e depois prova com 2 cases, depoimentos, logos de clientes e atividade no GitHub.
- **Direção visual:** branco puro, uma única família sans em dois pesos, serifada só para momentos de voz (títulos de case, citações). Cor vem quase só das imagens dos produtos.
- **O que comunica:** senioridade por contenção. Poucos cases, muito espaço, nenhum adjetivo de autopromoção além da frase de intro.

## 2. Estrutura

### Home (ordem)
1. Intro: tela cheia escura `#121212` com frase digitada "I like to design cool stuff" e cursor. Some após ~3 a 5 s **[estimado]**.
2. Nav centralizada no topo: logo (estrela de 4 pontas) + Projects, About, Shikai, Contact.
3. Hero: um parágrafo de apresentação, 3 linhas, na coluna central. Empresas citadas com ícone do app inline + sublinhado.
4. Recent work: 2 cards de case (capa + nome + uma linha).
5. Bragging zone: depoimento em carrossel com indicador de progresso.
6. Partners and clients: grid de logos 4 × 2, monocromático.
7. GitHub: gráfico de contribuições dos últimos 60 dias.
8. Footer "Index": 3 colunas (Pages, Selected work, Contact) + linha de copyright.

### Case (iFood)
1. Capa no topo (mesma imagem do card da home, continuidade).
2. Coluna esquerda: papel e período (cargo "Staff Product Designer" e período 2024 a 2026); coluna central: H1 serifado com o nome do projeto.
3. Breadcrumb (Home / iFood) + índice de seções fixo à esquerda, com indicador da seção ativa.
4. Context, depois "My role" e "Team" lado a lado.
5. Cada subprojeto (Account Link, HR App Area, Homepage Redesign) como H2 serifado, com sub-blocos H3: Opportunity, Hypotheses, Research, Solution, Results.
6. Hipótese em destaque como citação serifada centralizada.
7. Dados de pesquisa em card cinza e "Learnings" em grade 2 × 2 com número + barra.
8. Botão "Showcase mode" (vermelho) no índice lateral.

### Grid **[medido]**
- Desktop 1440: `grid-template-columns: 332px 680px 332px`, `column-gap: 24px`, padding lateral `24px`.
- Lógica: **coluna de rótulo à esquerda** (títulos de seção "Recent work", meta do case, índice), **coluna de leitura central de 680px**, coluna direita vazia que equilibra a central.
- Cada seção da home: `padding-top: 200px`. Ritmo vertical muito generoso e constante.
- Mobile 390: coluna única, margem `24px` **[medido no screenshot]**. Rótulo passa a ficar acima do conteúdo. Nav vira ícone de menu (duas linhas).

### CTAs
Não há CTA de botão na home. A ação é clicar no card ou nos links do texto. Contato fica na nav e no footer. Coerente com o tom: o portfólio convida, não empurra.

## 3. Elementos visuais

### Cores **[medido]**
| Papel | Valor | Contraste sobre #FFF |
|---|---|---|
| Fundo | `#FFFFFF` | |
| Texto principal | `#121212` | 18,7:1 |
| Títulos H3 / links do footer | `#000000` | 21:1 |
| Texto secundário (rótulos, descrição de card) | `#5E5D65` | 6,5:1 |
| Fundo da intro | `#121212` | |
| Card de dados no case | `#F4F4F4` | `#5E5D65` sobre ele: 5,9:1 |
| Divisores | `#D9D9D9` 1px (footer), `#E6E6E6` (trilho do índice) | |
| Índice lateral, item inativo | `#C4C4C4` | **1,9:1, reprova AA** |
| "Showcase mode" | `#B30000` | |
| Gráfico GitHub | `#0C7339`, `#50B77D`, `#79C79B` | |
| Acento por case | rosa iFood nas barras de dados e no fundo da capa | |

Neutros fazem quase todo o trabalho. Cor saturada só aparece em: imagens de produto, ícones de empresa inline, gráfico do GitHub, barras de dados do case. Estimativa de área colorida na home: menos de 5% fora das capas **[estimado]**.

### Tipografia **[medido]**
- **Sans:** Google Sans Flex, pesos 400 e 500. Faz UI, corpo e rótulos.
- **Serif:** fonte "Mayonice" carregada (400). Usada no H1 e H2 do case. Na citação, o computado é `Georgia, "Times New Roman"` (fallback do sistema renderizou).
- **Tracking:** `normal` em todos os estilos. Nenhum ajuste negativo, mesmo no maior título.

| Estilo | Família | Tamanho / entrelinha | Peso | Cor |
|---|---|---|---|---|
| Intro da home (hero) | Sans | 18 / 25,2 (1,4) | 400 | `#121212` |
| Nav | Sans | 14 / normal | 500 | `#121212` |
| Rótulo de seção ("Recent work") | Sans | 14 / normal | 400 | `#5E5D65` |
| Nome do case no card | Sans | 14 | 500 | `#000` |
| Descrição do card | Sans | 14 | 400 | `#5E5D65` |
| H1 do case | Serif | 40 / 44 (1,1) | 400 | `#121212` |
| H2 do case (subprojeto) | Serif | 24 / 27,6 (1,15) | 400 | `#121212` |
| H3 do case (Opportunity, Research) | Sans | 14 | 500 | `#121212` |
| Corpo do case | Sans | 14 / 22,4 (1,6) | 400 | `#121212` |
| Citação (depoimento, hipótese) | Serif | 20 / ~23 | 400 | `#5E5D65` na home, `#121212` no case |
| Número de dado ("58%") | Sans | ~24 **[estimado]** | 400 | `#121212` |

Escala curtíssima: 14, 18, 20, 24, 40. A hierarquia vem de **família (sans × serif), peso (400 × 500) e cor (preto × cinza)**, não de tamanho. A medida da coluna (680px) com corpo 14px dá ~100 caracteres por linha no case, acima do ideal de leitura.

### Ícones e imagens
- **Capas:** 680 × 387 (≈ 16:9) **[medido]**, raio 10px. Fundo da capa com gradiente radial desfocado na cor da marca (`linear-gradient(160deg, #FFF 20%, #FDEEF4 100%)` + manchas desfocadas) e mockup de celular cortado na base. A capa da Vittude é uma imagem de marca (fundo marrom com grão e logo).
- **Mockup de celular:** raio `14.32% / 6.72%` (proporcional ao aparelho) **[medido]**.
- **Ícones de empresa inline:** ~18px, quadrados arredondados, colados ao nome no texto.
- **Logos de clientes:** monocromáticos pretos, altura ~16 a 33px, centrados em células iguais.
- **Avatar do depoimento:** 24px, circular.
- **Logo:** estrela de 4 pontas, traço fino, ~32 × 21px.

### Espaçamento e alinhamento
- Base aparente de 4/8px **[estimado]**. Valores recorrentes: 24 (margem e gutter), 200 (topo de seção), ~40 a 56 entre card e card **[estimado]**, ~16 entre capa e legenda **[estimado]**.
- Alinhamento rígido à esquerda da coluna central (x = 380px em 1440). Tudo na home começa nessa linha, exceto os rótulos e a nav.

## 4. Detalhes

- **Sombras:** nenhuma em todo o site **[medido]**. Profundidade vem de cor de fundo (`#F4F4F4`) e de blur.
- **Raios [medido]:** 2px (dominante, 61 ocorrências: barras, pequenos elementos), 10px (capas), 99px (pílulas, barras de progresso), 50% (avatares).
- **Bordas:** só divisores de 1px `#D9D9D9` no footer e trilho do índice. Cards sem borda.
- **Sublinhado de link:** desenhado à parte (o `text-decoration` do `<a>` é `none`), linha fina cinza abaixo do nome, ~1px, ~3px de offset **[estimado]**.
- **Legenda do card:** nome em 500 preto + descrição em 400 cinza **na mesma linha**, separados por ~12px **[estimado]**. Compacto e muito legível.
- **Índice do case:** trilho vertical de 1px; o trecho ativo fica preto e o texto ativo preto, inativos `#C4C4C4`.
- **Depoimento:** indicador de progresso de 80 × 3px **[estimado]**, em pílula, que avança com o tempo.
- **Motion [medido]:**
  - Reveal de seção: `opacity 1.1s` + `transform 1.3s`, `cubic-bezier(0.16, 1, 0.3, 1)` (expo out longo).
  - Reveal com blur: `opacity` + `filter 0.4s cubic-bezier(0.22, 0.61, 0.36, 1)`. Texto e imagem entram desfocados e ficam nítidos.
  - Hover: `opacity` / `color 0.25s` mesma curva.
  - Menu: `cubic-bezier(0.34, 1.56, 0.64, 1)` (leve overshoot) em 0,6s.
  - Existe regra `prefers-reduced-motion` no CSS, mas com redução ativa o blur reveal ainda apareceu nos screenshots **[estimado]**.
- **Intro:** texto digitado com cursor em tela escura. Bonito uma vez, custoso a cada visita.

## Pelos 10 princípios

- **Acerta**
  - **Minimalismo:** uma família sans em 2 pesos, escala de 5 tamanhos, zero sombra. Nada sobra.
  - **Discrição:** o branco e a coluna única deixam as capas carregarem toda a cor.
  - **Honestidade:** a home prova com coisas verificáveis (empresas, depoimentos com nome, logos, GitHub) em vez de adjetivos.
  - **Atenção aos detalhes:** ícone do app ao lado do nome da empresa, legenda em uma linha, curvas de easing escolhidas por tipo de movimento.
- **Pode melhorar**
  - **Compreensibilidade e acessibilidade:** itens inativos do índice em `#C4C4C4` (1,9:1) reprovam AA. Usar `#5E5D65` com opacidade de peso, não de cor.
  - **Sustentabilidade de atenção:** a intro digitada atrasa o conteúdo a cada visita. Mostrar só na primeira visita ou cortar.
  - **Leitura longa:** corpo 14px em 680px de largura passa de 90 caracteres por linha. Subir para 16px ou estreitar a coluna de texto.

## Pontos de atenção contra as convenções travadas

- **Fundo de mockup com gradiente:** a capa do iFood é exatamente isso (gradiente rosa desfocado atrás do celular). Está na sua lista de proibidos. Levar a composição (mockup cortado na base, centralizado), **não** o fundo.
- **Números e barras no case:** o bloco "Learnings" mostra percentuais grandes com barra. Não é um dashboard de stats da home, é dado de pesquisa dentro da narrativa. Preciso da sua decisão se isso conta como "dashboard de números".
- **Fonte:** o site usa Google Sans Flex + serifada. O projeto usa PP Neue Montreal + Satoshi. Levar a **lógica** (uma sans faz quase tudo, hierarquia por peso e cor), não as famílias. A serifada para títulos de case não tem par no projeto.
- **Verde:** o gráfico do GitHub é o único verde do site e funciona como micro-acento, perto do papel que o `#3DD464` terá aqui. O `#3DD464` tem 1,9:1 sobre branco, então nunca como texto.

## Para o repertório

1. **Grid de 3 colunas com rótulo à esquerda e leitura no centro (332 / 680 / 332).** Por que funciona: o rótulo de seção nunca disputa com o conteúdo, e o olho sempre volta à mesma linha x = 380. Dá ritmo editorial sem precisar de títulos grandes.
2. **Hierarquia por peso e cor, não por tamanho.** Corpo, rótulo, nome e descrição em 14px, separados por 400 × 500 e `#121212` × `#5E5D65`. Por que funciona: a página fica calma e o pouco que é grande (hero, H1 de case) ganha muito peso.
3. **Legenda de card em uma linha: nome 500 + descrição 400 cinza.** Por que funciona: o card vira imagem + uma frase. Escaneável, e a imagem continua sendo a protagonista.
4. **Prova social com nomes reais e ícones inline.** Por que funciona: ícone do app + nome da empresa no texto dá reconhecimento instantâneo sem bloco de logos no hero.
5. **Easing por tipo de movimento.** Reveal longo em expo out (1,1 a 1,3s), hover curto (0,25s), menu com leve overshoot. Por que funciona: cada movimento tem uma personalidade coerente com o que faz, e o conjunto parece "caro" sem chamar atenção.
