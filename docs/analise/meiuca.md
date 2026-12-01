# Análise: meiuca.design

Fonte: https://meiuca.design/ (home), capturada em 01/12/2026.
Screenshots em `references/meiuca/`.

Legenda: **[medido]** = CSS computado via Playwright ou amostra de pixel. **[estimado]** = olho no screenshot.

`references/notas.md` ainda não existe. Esta análise não foi cruzada com as suas notas.

**Estilo em poucas palavras:** escuro, cinematográfico, leve na tipografia, rico em imagem, contemporâneo.
**Estilo de UI:** Dark Modern Minimal, com influência de showcase (marquee de projetos, blocos de cor saturada).

## 1. Estratégia

- **Intenção:** estúdio brasileiro de design e IA. A frase do hero posiciona: "Somos um estúdio de design brasileiro para quem acredita que a inteligência artificial escala talento, mas não o substitui."
- **Público:** líderes de produto e marca em empresas médias e grandes (Itaú, Gol, Globo, Sicredi aparecem como clientes).
- **Direção visual:** fundo preto, tipografia fina (300) em branco, muita imagem de projeto em movimento, um azul elétrico como bloco de cor e amarelo no logo.
- **O que comunica:** maturidade (10 anos, design system como especialidade) com energia de estúdio.

## 2. Estrutura

### Home (ordem)
1. Intro animada (letras e imagens entrando e saindo, contador).
2. Hero: frase grande em fonte fina, com marquee horizontal de imagens de projetos abaixo (72s, linear, infinito).
3. Bloco azul `#001EFF` em tela quase cheia: "Há 10 anos ajudamos empresas a reimaginar suas experiências digitais." + botão "Sobre nós". Círculos tracejados de fundo.
4. **Serviços** em acordeão: Brand, Design System, Product Design, Inteligência artificial. Cada item aberto mostra parágrafo, tags em caixa pequena e um mosaico de imagens à direita.
5. **Insights:** 3 cards escuros com degradê, ícone/imagem, título centralizado, resumo e autor (avatar + nome + cargo).
6. **Clientes:** grade de 3 colunas com nome do cliente e uma frase sobre o que foi feito (Gol + Smiles, Editora Globo, Itaú, Mude, Caju, Jeitto, Matrix Care, Sicredi).
7. Footer: newsletter com campo sublinhado, copyright.
8. Uma miniatura de projeto flutuante no canto inferior direito acompanha o scroll (cursor/preview fixo).

### Grid **[medido]**
- **16 colunas de 66,25px, gutter 20px, padding lateral 40px** (largura total 1440).
- Acordeão de serviços: número na coluna 1, título a partir da coluna 4 (x = 213), mosaico de imagens na metade direita.
- Seção "Clientes": rótulo na coluna 1 e três colunas de conteúdo.
- Hero: `padding: 246px 0 256px`, `gap: 136px` entre frase e marquee **[medido]**.

### CTAs
Botões pílula com contorno sutil ("Sobre nós", "Ver mais"). O CTA principal é a navegação pelo acordeão e pelos cards.

## 3. Elementos visuais

### Cores **[medido]**
| Papel | Valor |
|---|---|
| Fundo | `#000000`, `#111111`, `#141517` (camadas) |
| Texto | `#FFFFFF` |
| Texto secundário | branco a 75%, 60% e 40%; cinza `#989898` nas tags |
| Divisórias | branco a 10% e 15% |
| Bloco de cor | azul `#001EFF` |
| Logo no bloco azul | amarelo **[estimado]** |

Sobre `#000`: branco a 60% ≈ `#999999` (7,4:1) passa AA; **branco a 40% ≈ `#666666` (3,7:1) reprova AA** para texto pequeno (os números "01, 02..." e itens inativos do acordeão).

### Tipografia **[medido]**
Família única: **Archivo** (variável, 100 a 900). Peso dominante **300**.

| Estilo | Tamanho / entrelinha | Peso | Tracking |
|---|---|---|---|
| Hero | 60 / 66 (1,1) | 300 | −1,5px (−0,025em) |
| Frase do bloco azul | 32 / 38 (1,2) | 300 | normal |
| Título de serviço (acordeão) | 32 / 28,8 (0,9) | 400 | −0,64px (−0,02em) |
| Título de cliente | 30 / 40 | 400 | −0,75px |
| Título de insight | 24 / 28,8 | 400 | −0,72px (−0,03em) |
| Parágrafo de serviço | 20 / 23 (1,15) | 300 | +0,2px |
| Corpo | 16 / 28 (1,75) | 300 | −0,24px |
| Resumo de insight | 14 / 22,4 | 300 | normal |
| Tags e numeração | 10 a 12 / 12 a 14 | 300 | +0,24 a +0,5px |

- O peso **300 em branco sobre preto** é a assinatura: leveza no lugar de impacto.
- Tags pequenas com tracking positivo; títulos com tracking negativo.

### Ícones e imagens
- Imagens de projeto em proporções variadas (3:4, 4:3, 1:1), sem raio, em marquee e mosaicos.
- Mistura de screenshots de interface, ensaios fotográficos (alguns feitos com IA) e peças de marca.
- Vídeo no marquee.

### Espaçamento e alinhamento
- Seções altas e respiradas; o acordeão fechado tem linhas de 93px com divisória de 1px.
- Padding interno das linhas do acordeão: `32px 40px` **[medido]**.

## 4. Detalhes

- **Raios [medido]:** `100px` (pílulas), `50%` (avatares), `8px` (3 elementos pequenos), `120px` (1). Imagens sem raio.
- **Sombra:** um único glow `0 0 80px rgba(255,255,255,0.2)`.
- **Círculos tracejados** no bloco azul, como desenho técnico de fundo.
- **Sublinhado animado** em links: `background-size 0,5s cubic-bezier(0.16, 1, 0.3, 1)` com degradê de 1 cor.
- **Motion [medido]:**
  - Curva padrão do site: `cubic-bezier(0.16, 1, 0.3, 1)` (expo out), a mesma do flaviopires.
  - Reveal: `opacity 0,8s` + `transform 0,8 a 1,2s`.
  - Intro com letras (`0,95s`) e imagens com blur (`0,8s`), contador de `1,3s`.
  - Marquee de `72s linear`.
  - Hover de cor em `0,15s cubic-bezier(0.4, 0, 0.2, 1)`.
  - Existe regra `prefers-reduced-motion`.

## Pelos 10 princípios

- **Acerta**
  - **Utilidade:** o acordeão de serviços mostra texto e prova visual juntos, sem trocar de página.
  - **Honestidade:** clientes listados com uma frase concreta do que foi feito em cada um.
  - **Atenção aos detalhes:** uma curva de easing para quase tudo, tracking ajustado por tamanho.
- **Pode melhorar**
  - **Acessibilidade:** texto a 40% de opacidade reprova AA; tipografia 300 pequena em branco sobre preto cansa.
  - **Sustentabilidade de atenção:** intro animada, marquee infinito e miniatura flutuante competem com a leitura.
  - **Discrição:** muitas imagens em movimento ao mesmo tempo; o olho não tem onde descansar.

## Pontos de atenção contra as convenções travadas

- **Fundo escuro:** o projeto trava base clara. Levar a estrutura (acordeão, lista de clientes), não o tema.
- **Miniatura flutuante que segue o scroll:** fica perto de "cursor customizado", que é proibido. Não levar.
- **Bloco azul em tela cheia:** mesmo caso do lilastrategy. Contra "verde só como micro-acento".
- **Fonte:** Archivo 300. O projeto usa PP Neue Montreal + Satoshi; levar a ideia de peso leve no texto grande, se combinar com o seu tom, e checar contraste.

## Para o repertório

1. **Acordeão de serviços com texto + mosaico de imagens.** Por que funciona: mostra amplitude sem criar quatro páginas; o usuário escolhe o que abrir. Serve para "como trabalho" ou para áreas de atuação (healthcare, IA, enterprise).
2. **Lista de clientes com uma frase do que foi feito.** Por que funciona: transforma logo em evidência; é a versão honesta de "trusted by".
3. **Card de insight com autor (avatar + nome + cargo).** Por que funciona: dá rosto ao conteúdo e sinaliza que o texto é opinião assinada.
4. **Uma curva de easing para o site inteiro (`0.16, 1, 0.3, 1`).** Por que funciona: aparece também no flaviopires; dá unidade ao movimento com um só token.
5. **Tags pequenas em caixa com tracking positivo abaixo do parágrafo.** Por que funciona: resumem as entregas (Estratégia, Identidade visual, Tom de voz) e funcionam como palavras-chave para quem escaneia.
