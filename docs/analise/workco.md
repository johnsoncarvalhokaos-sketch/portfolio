# Análise: work.co

Fonte: https://work.co/ (home), capturada em 01/12/2026.
Screenshots em `references/workco/`. O vídeo do bloco "Latest" vem do Vimeo, que ficou bloqueado na captura; por isso aparece um vazio grande nos screenshots.

Legenda: **[medido]** = CSS computado via Playwright. **[estimado]** = olho no screenshot.

`references/notas.md` ainda não existe. Esta análise não foi cruzada com as suas notas.

**Estilo em poucas palavras:** editorial, sóbrio, preciso, institucional, branco.
**Estilo de UI:** Modern Minimal editorial (Swiss), com par sans + serifada clássica.

## 1. Estratégia

- **Intenção:** agência de produto digital que se apresenta como uma publicação. A home é um índice: manchete, novidades, lista de seções, newsletter.
- **Público:** executivos de grandes marcas. A prova vem de uma citação da imprensa ("Entrusted with digital product innovation by companies like Apple, Google, Nike." Fast Company) logo abaixo do título.
- **Direção visual:** branco, preto e um vermelho de marca. O site é quase só tipografia; as imagens entram pequenas, como miniaturas de notícia.
- **O que comunica:** autoridade sem esforço. Não há hero visual, há uma frase.

## 2. Estrutura

### Home (ordem)
1. Faixa vermelha fina no topo da página (assinatura de marca).
2. Coluna esquerda: logo (quadrado vermelho "Work & Co") + "Part of Accenture Song". Coluna direita: H1 "We solve complex problems through design & technology", citação serifada e link "Learn more" em vermelho.
3. **Latest:** destaque em vídeo + título + link; depois "Updates" em grade de 2 colunas com miniatura, título e uma linha.
4. **Index:** lista grande de seções (Select Clients, Expertise, Outcomes, Process, Leadership, News, Careers), cada uma numa linha com divisória.
5. **Stay informed:** uma frase serifada + botão pílula preto "Subscribe".
6. Footer: "★★ Work & Co, Copyright 2013 a 2026" + três colunas (Contact, Headquarters, Utilities).

### Grid **[medido]**
- Contêiner de **1080px** centralizado (x = 180 em 1440).
- Duas colunas fixas: **rótulo de 340px** (x = 190) e **conteúdo de 700px** (x = 550). Mesmo padrão "rótulo à esquerda, leitura à direita" do flaviopires.
- Cada bloco é separado por uma linha horizontal de 1px que atravessa as duas colunas.
- Mobile: coluna única; o H1 e a citação crescem e ocupam a largura inteira.

### CTAs
"Learn more" em vermelho serifado, sublinhado. Único botão sólido: "Subscribe" (pílula preta).

## 3. Elementos visuais

### Cores **[medido]**
| Papel | Valor |
|---|---|
| Fundo | `#FFFFFF` |
| Texto | `#000000` |
| Link / acento | `#DB2223` (4,9:1 sobre branco) |
| Vermelho da marca (logo, faixa) | `#FF3029` |
| Divisórias | `#EDEDED`, `#DDDDDD` |
| Botão | `#000000` com texto branco |

O vermelho aparece em três lugares: faixa do topo, logo e links. É acento real, bem abaixo de 5% da tela.

### Tipografia **[medido]**
Par: **Helvetica Now Display** (400, 500) + **Adobe Garamond Pro** (400).

| Estilo | Família | Tamanho / entrelinha | Tracking |
|---|---|---|---|
| H1 | Helvetica Now Display 500 | 56 / 56 (1,0) | −1,12px (−0,02em) |
| Item do índice | Helvetica Now Display 500 | 36 / 40 (1,1) | −0,72px (−0,02em) |
| Rótulos e títulos de card | Helvetica Now Display 500 | 21 / 28 (1,33) | −0,21px (−0,01em) |
| Botão | Helvetica Now Display 500 | 18 / 27 | −0,18px |
| Footer | Helvetica Now Display 400 | 16 / 28 | −0,25px |
| Citação, descrições, newsletter | Adobe Garamond Pro 400 | 20 / 30 (1,5) | −0,2px |

- **Divisão de papéis clara:** a sans dá estrutura (títulos, rótulos, navegação); a serifada dá voz (citações, descrições, chamadas).
- Tracking negativo proporcional ao tamanho (−0,02em no grande, −0,01em no médio).

### Ícones e imagens
- Miniaturas de notícia em proporção ~16:9, sem raio, sem moldura.
- Ícone único "★★" no footer como assinatura.

### Espaçamento e alinhamento
- Blocos separados por divisória + ~120px de respiro **[estimado]**.
- Itens do índice: ~41px entre linhas, cada um com divisória de 1px `#EDEDED`.

## 4. Detalhes

- **Sublinhado de link desenhado com sombra interna:** `box-shadow: inset 0 -1px 0 #FFF, inset 0 -2px 0 <cor>` **[medido]**. Resultado: linha de 1px, afastada 1px da base do texto, na cor do link (vermelho ou preto). Mais controlável que `text-decoration`.
- **Raios [medido]:** só `50px` nos botões pílula. Nada mais é arredondado.
- **Sombras:** nenhuma, além do truque do sublinhado.
- **Motion [medido]:** hover de cor em `0,25s` (sem curva customizada), troca de cor de fundo em `0,3s`. Nenhuma animação de entrada. Não há regra `prefers-reduced-motion`, porque quase não há o que reduzir.

## Pelos 10 princípios

- **Acerta**
  - **Discrição:** a página inteira é tipografia e divisórias; nada compete com o conteúdo.
  - **Longevidade:** Helvetica + Garamond, branco e um vermelho. Não depende de moda.
  - **Compreensibilidade:** a home é literalmente um índice do site.
- **Pode melhorar**
  - **Estética das imagens:** as miniaturas são pequenas e heterogêneas; o trabalho visual da agência quase não aparece.
  - **Mobile:** a serifada a 20px com entrelinha 1,5 fica grande em 390px e empurra o conteúdo para baixo.

## Pontos de atenção contra as convenções travadas

- **Fonte serifada para voz:** o projeto usa PP Neue Montreal + Satoshi, ambas sans. A lógica "uma fonte para estrutura, outra para voz" já existe no projeto (títulos × corpo), mas sem serifada. Não trocar fonte.
- **Vermelho como acento:** é o mesmo papel do `#3DD464`, com uma diferença: aqui o vermelho é usado em **texto de link** (passa AA a 4,9:1). O verde não passa AA em texto sobre branco, então não dá para copiar esse uso.
- **Base clara:** totalmente alinhado.

## Para o repertório

1. **Duas colunas fixas (rótulo 340 / conteúdo 700) dentro de 1080px.** Por que funciona: o mesmo padrão do flaviopires, em escala menor; o rótulo vira um sumário lateral e a leitura fica na coluna de 700px.
2. **Sublinhado com `box-shadow` inset.** Por que funciona: espessura, distância e cor exatas, iguais em todos os navegadores e sem cortar descendentes de forma irregular.
3. **Home como índice.** Por que funciona: lista grande de seções com divisória é escaneável, clicável e honesta; dá para usar no archive.
4. **Prova social em forma de citação logo abaixo do título.** Por que funciona: substitui "prêmios na home" sem virar dashboard; uma frase de terceiro vale mais que uma lista.
5. **Um acento de cor usado só em três papéis (marca, faixa, link).** Por que funciona: a cor fica previsível; o usuário aprende que vermelho é clicável.
