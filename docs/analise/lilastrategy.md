# Análise: lilastrategy.com

Fonte: https://lilastrategy.com/ (home), capturada em 01/12/2026.
Screenshots em `references/lilastrategy/` (o site usa scroll suave via JS; a captura foi feita rolando com a roda do mouse).

Legenda: **[medido]** = lido do CSS computado via Playwright ou amostra de pixel. **[estimado]** = olho no screenshot.

`references/notas.md` ainda não existe. Esta análise não foi cruzada com as suas notas.

**Estilo em poucas palavras:** editorial, brutalista controlado, gráfico, preto e branco, confiante.
**Estilo de UI:** Swiss / International Typographic com influência Neo-brutalista (formas geométricas chapadas, tipografia condensada em caixa alta), mais textura de grão.

## 1. Estratégia

- **Intenção:** vender método. A marca é uma consultoria de estratégia, e o site se comporta como um pôster de sistema: "Transforme toda a complexidade da sua marca em um sistema operacional".
- **Público:** gestores e diretores de marca. Linguagem de negócio (preço de venda, jornada de trabalho, lucro) com estética de estúdio de design.
- **Direção visual:** preto e branco quase absoluto, quadrados e cubos geométricos como ilustração, tipografia condensada enorme. A cor aparece em um único bloco (degradê azul) para apresentar o produto-método "The Brand Cube".
- **O que comunica:** rigor e sistema. Tudo é grade, quadrado, régua.

## 2. Estrutura

### Home (ordem)
1. Header: logo "lil" à esquerda, nav centralizada em caixa alta (Home, Sobre, Método, Contato), ícone de menu à direita.
2. Hero: título condensado em 5 linhas à esquerda, quadrado-dentro-de-quadrado à direita. Abaixo, dois parágrafos curtos lado a lado.
3. Faixa de 4 "provas": ícone de asterisco + frase em caixa alta com número em negrito ("Alcance até 38% mais no preço de venda...").
4. Bloco "The Brand Cube" (ilustração de cubos), depois seção preta: texto institucional à esquerda, logo "lila strategy" grande à direita, botão "Sobre nós".
5. Featured projects: carrossel horizontal de cards com foto em P&B, nome do cliente em negrito e disciplinas em caixa alta pequena. Indicador "01 ... 05" com barra de progresso.
6. Seção em degradê azul: "1 sistema. Todas as decisões." + wordmark "the brand cube", texto e botão "Conheça nossa metodologia".
7. Footer preto: logo, CTA de e-mail grande, newsletter, links, linha de copyright em três colunas.

### Grid **[medido]**
- Desktop 1440: **12 colunas de 88,3px, gutter 20px, margem lateral 80px**, área útil 1280px.
- Existe um overlay de grid no código (`lila-grid-overlay`), também em 24 colunas. A grade é parte explícita do sistema.
- Faixa de provas: 4 colunas de 305px com gap de 20px.
- Mobile 390: coluna única, margem ~20px **[estimado]**. A ilustração sobe para antes do título.

### CTAs
Botões com contorno de 1px e raio pequeno ("Sobre nós", "Conheça nossa metodologia"). O CTA principal do footer é o e-mail sublinhado em tamanho grande.

## 3. Elementos visuais

### Cores **[medido]**
| Papel | Valor |
|---|---|
| Fundo claro | `#FFFFFF` com textura de grão (pixels entre `#FBFBFB` e `#FFFFFF`) |
| Texto e formas | `#000000` |
| Texto secundário (copyright) | `#5E5E5E` (6,4:1 sobre branco) |
| Seções escuras | `#000000` |
| Cinzas de apoio | `#F4F4F4`, `#EAEAEA` |
| Bloco do método | degradê azul de `#2A63E8` a `#54A2DC` |
| Rosa (pontual) | `#F9CDCD` |

Na prática o site é 2 cores (preto e branco) e o degradê azul ocupa uma seção inteira. Não é micro-acento: é um "momento" de cor.

### Tipografia **[medido]**
Família única: **Benton Sans**, em três larguras (Compressed, normal, Wide) e pesos 300 a 700. A hierarquia vem da **largura** da fonte, não de famílias diferentes.

| Estilo | Família | Tamanho / entrelinha | Tracking | Caixa |
|---|---|---|---|---|
| Hero | Benton Sans Compressed 400 (palavras-chave em 700) | 90 / 85,5 (0,95) | normal | alta |
| Título de seção ("Featured projects") | Benton Sans Wide 400/700 | 33 / 36,3 (1,1) | −1,65px (−0,05em) | alta |
| Palavra grande ("Sobre") | Benton Sans 700 | 76 / 85 | −0,76px | baixa |
| Nome do case | Benton Sans 700 | 18,5 / 20,35 | +0,185px | alta |
| Disciplinas do case | Benton Sans 400 | 14 / 17,5 | +0,42px (+0,03em) | alta |
| Nav, rótulos, botões | Benton Sans 400/700 | 12 / 12 a 28 | −0,15 a −0,24px | alta |
| Parágrafos | Benton Sans 400 com trechos em 700 | ~14 / ~20 **[estimado]** | normal | baixa |

- Muito uso de **caixa alta** em rótulos e títulos, compensado por tracking ajustado por tamanho: negativo no grande, positivo no pequeno.
- Ênfase dentro do parágrafo por **negrito** em trechos ("do modelo de negócio à comunicação"), não por cor.

### Ícones e imagens
- Ilustrações geométricas chapadas (quadrados, cubos isométricos), preto sólido com contorno de ~3px.
- Ícones de asterisco/estrela em linha fina, com variação de peso entre os quatro (do mais fino ao mais grosso).
- Fotos dos cases em **preto e branco**, cards de 434 × 538 (~4:5) **[medido]**, sem raio.
- Logos de produto (VAA, Brand Cube) pequenos e monocromáticos.

### Espaçamento e alinhamento
- Tudo começa na margem de 80px. Título, parágrafos e faixa de provas encostam na coluna 1.
- Ritmo vertical grande entre seções (~200px **[estimado]**). Dentro dos blocos, espaçamento apertado (parágrafo de 4 a 5 linhas, gap pequeno entre nome e disciplinas do case).

## 4. Detalhes

- **Textura de grão** sobre os fundos claros e escuros (o branco oscila entre `#FBFBFB` e `#FFFFFF`). Dá materialidade de impresso.
- **Raios [medido]:** praticamente zero. Só `9,8px` em 7 elementos (botões) e `50%` em 6 (pontos/indicadores). Cards e imagens sem raio.
- **Sombras:** nenhuma, exceto um `inset 0 0 0 1px` usado como borda.
- **Bordas:** 1px preto ou branco, régua horizontal de 1px separando a faixa de provas.
- **Padrão listrado** em diagonal (`repeating-linear-gradient(135deg, ...)`) como placeholder ou fundo de card.
- **Motion [medido]:**
  - Texto que sobe linha por linha (`translate-up 0,75s cubic-bezier(0.5, 0, 0, 1)`), 18 ocorrências.
  - Reveal em cascata: `opacity 1s` + `transform 1,2s cubic-bezier(0.19, 1, 0.22, 1)` com atrasos de 0,15 / 0,4 / 0,65 / 0,9s.
  - Hover: `0,25s cubic-bezier(0.28, 0, 0.49, 1)`.
  - Tela de carregamento com o logo ("logo takeover") e menu em painel lateral.
  - Há regra `prefers-reduced-motion` no CSS.

## Pelos 10 princípios

- **Acerta**
  - **Atenção aos detalhes:** tracking ajustado por tamanho, grid de 12 colunas visível no código, variação de peso nos ícones de asterisco.
  - **Estética:** a tipografia condensada em caixa alta com palavras-chave em negrito cria um título que se lê como manchete.
  - **Compreensibilidade:** a proposta cabe no hero, e o método tem nome e símbolo próprios (The Brand Cube).
- **Pode melhorar**
  - **Honestidade:** os números da faixa de provas ("até 38%", "até 3× mais lucro") são genéricos, sem fonte nem caso. Parecem promessa, não evidência.
  - **Leitura:** muito texto em caixa alta pequena (12 a 14px) cansa e reduz a legibilidade em blocos longos.
  - **Sustentabilidade de atenção:** tela de carregamento + scroll sequestrado por JS atrasam o conteúdo e quebram o scroll nativo.

## Pontos de atenção contra as convenções travadas

- **Faixa de números ("até 38%", "3× mais lucro"):** é exatamente um "dashboard de números/stats" na home. Está na lista de proibidos. Não levar.
- **Base clara:** o site alterna seções brancas e pretas. O projeto trava base clara. Levar o branco com textura e, no máximo, uma seção escura pontual, se você aprovar.
- **Degradê azul em seção inteira:** não é fundo de mockup, mas vai contra o "verde só como micro-acento, até 5%". Levar a ideia de **um único momento de cor dedicado ao método**, não a área.
- **Fonte:** Benton Sans em três larguras. O projeto usa PP Neue Montreal + Satoshi. A lógica "hierarquia por largura" não tem equivalente direto sem trocar de fonte.
- **Contraste:** `#5E5E5E` sobre branco passa AA (6,4:1). Os textos brancos sobre o azul mais claro (`#54A2DC`) precisam de checagem: o título e o parágrafo da seção azul são pretos, o que funciona.

## Para o repertório

1. **Grid de 12 colunas explícito (88 / 20 / 80) e tudo ancorado na coluna 1.** Por que funciona: a página parece projetada, não montada. O olho aprende a linha de partida e a reconhece em cada seção.
2. **Ênfase por negrito dentro do parágrafo.** "conecte todas as dimensões... **do modelo de negócio à comunicação**". Por que funciona: o leitor apressado lê só o negrito e ainda entende a proposta.
3. **Tracking ajustado por tamanho** (−0,05em no grande, +0,03em no pequeno em caixa alta). Por que funciona: título grande fica denso e coeso; rótulo pequeno respira e continua legível.
4. **Card de case = imagem + nome em negrito + disciplinas em caixa alta pequena.** Por que funciona: três níveis de leitura em um bloco compacto, e as disciplinas servem de filtro mental ("branding, insight, campaign").
5. **Um método com nome e símbolo próprios.** Por que funciona: transforma "processo" em algo memorável e citável. Para um portfólio de product designer, equivale a dar nome à sua forma de trabalhar.
