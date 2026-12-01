# Síntese das referências

Base: 5 análises em `docs/analise/`: flaviopires, juanabrigo, lilastrategy, workco, meiuca.
Valores marcados como **[medido]** vêm do CSS real dos sites; **[proposta]** é a minha leitura do que levar, para você corrigir.

`references/notas.md` não existe. Esta síntese não foi cruzada com as suas notas nem com as anti-referências.

## A lógica do estilo (o que se repete)

### 1. Uma família, poucos pesos, hierarquia sem gritar
| Referência | Família principal | Pesos em uso |
|---|---|---|
| flaviopires | Google Sans Flex | 400, 500 |
| juanabrigo | Inter | 400 |
| lilastrategy | Benton Sans (3 larguras) | 300 a 700 |
| workco | Helvetica Now Display | 400, 500 |
| meiuca | Archivo | 300, 400 |

- Em 5 de 5, uma sans faz o trabalho estrutural.
- Em 4 de 5, a hierarquia vem de **peso, cor/opacidade ou largura** antes de tamanho. Só o lilastrategy usa tamanho extremo (90px).
- 2 de 5 usam uma segunda voz serifada para citação e descrição (flaviopires, workco).

**[proposta]** PP Neue Montreal em 2 pesos para títulos e rótulos; Satoshi em 2 pesos para corpo. Hierarquia primeiro por peso e cor, depois por tamanho.

### 2. Tracking ajustado ao tamanho **[medido]**
| Tamanho | Tracking observado |
|---|---|
| Títulos grandes (40 a 90px) | −0,02em a −0,05em (workco, lilastrategy, meiuca) |
| Títulos médios (20 a 36px) | −0,01em a −0,03em |
| Corpo (14 a 20px) | normal a −0,01em |
| Rótulos pequenos em caixa alta (10 a 14px) | +0,02em a +0,05em |

**[proposta]** adotar essa régua como token por estilo.

### 3. Coluna de rótulo + coluna de leitura
| Referência | Rótulo | Leitura | Contêiner |
|---|---|---|---|
| flaviopires | 332px | 680px | 1440 com margem 24 |
| workco | 340px | 700px | 1080 |
| lilastrategy | coluna 1 de 12 | colunas 4+ | 1280, margem 80 |
| meiuca | coluna 1 de 16 | colunas 4+ | 1440, margem 40 |
| juanabrigo | não tem | 560px | coluna única |

- Em 4 de 5, o título da seção fica numa coluna estreita à esquerda e o conteúdo começa numa linha fixa à direita.
- Coluna de leitura entre **560 e 700px** em todas.

**[proposta]** grid de 12 colunas, margem de 80px no desktop e 20 a 24px no mobile, gutter de 20 a 24px; rótulo nas colunas 1 a 3, leitura nas colunas 4 a 10 (~700px).

### 4. Neutros fazem quase tudo; um único momento de cor
| Referência | Neutros | Acento |
|---|---|---|
| flaviopires | `#FFFFFF`, `#121212`, `#5E5D65` | cor só nas imagens; verde no gráfico do GitHub |
| juanabrigo | `#131313`, `#E6E6E6` em opacidades | círculo azul `#182EF6` |
| lilastrategy | branco com grão, `#000` | seção em degradê azul |
| workco | `#FFFFFF`, `#000`, `#EDEDED` | vermelho `#DB2223` em links e marca |
| meiuca | `#000`, `#111`, branco em opacidades | bloco azul `#001EFF` |

- Em 5 de 5, a cor saturada aparece em um lugar só. Ela ganha significado por ser rara.
- Texto secundário sempre em cinza ou opacidade, entre 6 e 7,5:1 de contraste quando passa AA.

**[proposta]** off-white como fundo, preto quente para texto, um cinza secundário a ~6:1, e `#3DD464` só em marcadores, foco e um elemento de identidade.

### 5. Nenhuma sombra; raio pequeno ou zero
- Sombras decorativas: zero em 5 de 5. Profundidade vem de fundo cinza claro, divisórias de 1px ou blur.
- Raios: 0 a 10px em imagens e cards; 50 a 100px só em pílulas e avatares.
- Divisórias de 1px separam seções em 4 de 5.

**[proposta]** raio de 8 a 10px em imagens de case, pílula só em botões e tags, divisória de 1px entre seções.

### 6. Prova concreta no lugar de adjetivo
- flaviopires: empresas com ícone inline, depoimentos com nome.
- workco: citação da Fast Company abaixo do título.
- meiuca: cliente + uma frase do que foi feito.

**[proposta]** na home, prova por nome de empresa e citação; prêmios ficam dentro dos cases (convenção travada).

### 7. Motion lento na entrada, rápido no hover
| Tipo | Valores observados |
|---|---|
| Reveal de seção | 0,8 a 1,3s, `cubic-bezier(0.16, 1, 0.3, 1)` (flaviopires, meiuca) ou `(0.19, 1, 0.22, 1)` (lilastrategy) |
| Hover | 0,15 a 0,25s |
| Sem motion | juanabrigo, workco (quase nada) |

**[proposta]** um único easing expo out para entradas, duração de ~0,8s, hover de 0,2s, tudo desligado com `prefers-reduced-motion`.

## Onde divergem

| Dimensão | Extremo A | Extremo B | Leitura |
|---|---|---|---|
| Fundo | branco (flaviopires, workco) | preto (juanabrigo, meiuca) | lilastrategy alterna. Convenção travada: base clara. |
| Tamanho do título | 18px (flaviopires) | 90px (lilastrategy) | workco e meiuca ficam no meio (56 a 60px). |
| Densidade | 1 tela (juanabrigo) | 8.500px com marquee e acordeão (meiuca) | |
| Imagem | quase nenhuma (juanabrigo, workco) | protagonista (meiuca, flaviopires) | Para cases de produto, a imagem precisa aparecer. |
| Segunda fonte | serifada para voz (flaviopires, workco) | uma família só (juanabrigo, lilastrategy, meiuca) | O projeto já tem 2 sans travadas. |
| Motion | nenhum (juanabrigo) | intro, marquee, blur (meiuca, flaviopires) | |
| Peso do texto grande | 300 leve (meiuca) | 700 condensado (lilastrategy) | |

## Conflitos com as convenções travadas

| Referência | O que vem dela | Regra que fere | Proposta |
|---|---|---|---|
| flaviopires | gradiente desfocado atrás do mockup | fundo de mockup com gradiente | levar só a composição (mockup cortado na base) |
| flaviopires | bloco "Learnings" com % e barra | dashboard de números? | **precisa da sua decisão** |
| lilastrategy | faixa "até 38%… 3× mais lucro" na home | dashboard de números | não levar |
| lilastrategy, meiuca | seção inteira de cor saturada | verde só como micro-acento | não levar a área |
| meiuca | miniatura que segue o scroll | cursor customizado | não levar |
| juanabrigo, meiuca | fundo escuro | base clara | não levar |
| juanabrigo, meiuca, flaviopires | texto a 40% ou cinza claro em item inativo | contraste AA | usar no mínimo ~4,5:1 |

## Decisões pendentes para você

1. O bloco "Learnings" (dado de pesquisa com número e barra dentro do case) conta como "dashboard de números"?
2. Tamanho do título da home: perto de 56px (workco/meiuca) ou bem menor, deixando o texto de apresentação conduzir (flaviopires)?
3. Densidade da home: curta como o juanabrigo, ou com seções de serviços, clientes e insights como o meiuca?
4. Motion: só reveal discreto e hover, ou alguma assinatura (texto que sobe linha a linha, como no lilastrategy)?
