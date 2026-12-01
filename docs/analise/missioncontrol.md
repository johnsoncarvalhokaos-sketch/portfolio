# Análise: missioncontrol.co

Fonte: https://missioncontrol.co/ (home, /why, /experience), capturada em 01/12/2026.
Screenshots em `references/missioncontrol/`.

Legenda: **[medido]** = CSS computado via Playwright. **[estimado]** = olho no screenshot.

Foco desta análise, a pedido: **arco narrativo e estratégia de marca**, além das camadas visuais.

**Estilo em poucas palavras:** confiante, caloroso, premium, direto, otimista.
**Estilo de UI:** Modern Minimal com blocos de cor pastel e cards arredondados (influência "startup premium").

## 1. Estratégia

### Posicionamento em uma frase
"AI-native design studio for startups", com dois fundadores seniores em San Francisco e um time distribuído.

### A tensão que a marca resolve
Estúdio **novo** (Est. 2025) que precisa parecer **experiente**. A solução: a marca é nova, mas a experiência é antiga e nomeada. Todo o site alterna entre "acabamos de nascer" e "15+ anos com Meta, Google, Slack, Stripe".

### Voz
- Frases curtas, em primeira pessoa do plural, com ritmo de slogan: "You're building a company. We're in." / "Redesigned. Then Nasdaq." / "Bootstrapped. Adopted by banks."
- Fala **com** o fundador, não **sobre** a agência: "We work with founders who feel the same."
- Assume IA sem deslumbramento: "AI supports the process. Our team leads the ideas, creative direction, and final decisions."
- Usa "taste" como diferencial: "When anyone can create, a distinctive brand and a thoughtfully designed product become even more valuable."

## 2. Arco narrativo da home

| # | Seção | Pergunta que responde | Texto-chave |
|---|---|---|---|
| 0 | Hero | Quem são vocês para mim? | "You're building a company. We're in." + "Brand, product, and websites from an AI-native design and branding agency." |
| 1 | The studio | Por que vocês? | "We're hungry to make our best work. We work with founders who feel the same." + quem são e onde estão |
| 2 | Selected work | Vocês já fizeram isso? | Carrossel de cards com uma frase de resultado por projeto ("A new identity for decentralized finance.") |
| 3 | Client milestones | Funcionou? | Três histórias curtas: título de 4 palavras, uma frase de contribuição, um número grande do marco do cliente |
| 4 | Capabilities | O que exatamente vocês fazem? | 5 entregas com uma frase cada (Brand identity, Digital products, Websites, Development, Content) |
| 5 | The team | Quem vai trabalhar comigo? | "15+ years of experience. Hands-on from day one." + fotos dos fundadores + "Read our story" |
| 6 | FAQ | E as minhas objeções? | Por que vocês, quando chamar, como usam IA, com quem vou falar, preciso estar em SF, como começar |
| 7 | Contato | O que faço agora? | "We'd love to hear from you." + e-mail + wordmark gigante |

**A lógica do arco:** identificação, depois credibilidade, depois prova, depois escopo, depois pessoas, depois objeções, depois ação. Cada seção responde a uma dúvida que o visitante teria naquele ponto.

### Páginas de apoio
- **/why**: carta assinada pelos fundadores ("Hi. We're Anton and Dima."). Conta por que o estúdio existe, como pensam IA e gosto, e termina com um convite pessoal. Fecha com assinatura manuscrita estilizada.
- **/experience**: lista de 15 empresas (Meta, Google, Slack, Stripe...) com **uma frase do que foi feito** em cada. Assume abertamente que o trabalho foi feito na agência anterior (Clay Global).

### Padrões de escrita reaproveitáveis
1. **Título em duas frases curtas com virada:** "Redesigned. Then Nasdaq." Fato + consequência.
2. **Card de projeto = uma frase de resultado**, sem nome de disciplina.
3. **Experiência herdada declarada com honestidade:** "Projects created at Clay Global."
4. **FAQ como seção de objeções**, não como suporte.
5. **Carta dos fundadores** em vez de "sobre nós" institucional.

## 3. Elementos visuais

### Cores **[medido]**
| Papel | Valor |
|---|---|
| Fundo | `#F8F8F7` (off-white) |
| Texto | `#161716` |
| Texto secundário | `#727272` no subtítulo do hero (4,5:1, no limite do AA); `#5C6059` no corpo (6,0:1) |
| Superfície de card | `#EDEEEB` |
| Seção escura | `#161716` |
| Acento | verde-limão `#D6FF53` (botão "Read our story", footer) |
| Cards de marco | verde-menta, lilás, azul pastel (cada cliente com uma cor) |

O verde-limão aparece em dois pontos (botão e footer em degradê). É o papel mais próximo do `#3DD464` entre todas as referências.

### Tipografia **[medido]**
Família única: **Monument** (Grotesk), pesos 400 e 500.

| Estilo | Tamanho / entrelinha | Tracking |
|---|---|---|
| H1 | 100,8 / 100,8 (1,0) | −6,55px (−0,065em) |
| Número de marco ("$65M") | 160 / 152 | −10,4px (−0,065em) |
| Frase de seção | 41 a 44 / 1,16 | −0,035 a −0,04em |
| Subtítulo do hero | 30,5 / 39,7 (1,3) | −0,025em |
| Frase de card | 25,5 / 31 | −0,035em |
| H3 de capacidade | 20 / 25 | −0,025em |
| Corpo | 16 a 18 / 1,55 | normal |
| Rótulo de seção ("The studio") | 14 / 21 | normal |

- Peso **400 em tudo**, inclusive no H1 de 100px. O tamanho e o tracking muito negativo fazem o impacto, sem negrito.
- Rótulos numerados ("1 The studio", "2 Capabilities") com o número dentro de um círculo.

### Grid **[medido]**
- Contêiner até 1920px, padding lateral ~58px em 1440.
- Seções em duas colunas: **rótulo de 428px** e **conteúdo de 857px**, gap de 40px. Mesmo padrão do flaviopires e do work.co, com coluna de leitura maior.
- Card de marco: duas colunas (537 / 584) com padding de 57,6px.

### Imagens
- Cards de projeto em formato retrato, com cor de fundo forte e texto branco ou preto sobreposto na base.
- Fotos editoriais da equipe em locações (luz azul, céu), merch da marca em cenários de "missão espacial" (lua, planeta).
- Hero com imagem escura de horizonte e um sol laranja (metáfora de lançamento).

## 4. Detalhes

- **Raios [medido]:** `28px` em 18 elementos (cards, imagens, botões), `50%` em ícones. É a referência mais arredondada das seis.
- **Sombras:** nenhuma.
- **Bordas:** 1px em tons próximos à cor do card (verde, lilás, azul), quase invisíveis.
- **Motion [medido]:** easing único `cubic-bezier(0.22, 1, 0.36, 1)` (expo out); reveal com `clip-path` em 1,05s; transform de 0,6 a 0,9s; hover de 0,18s. Atraso de 0,16s para escalonar. Há regra `prefers-reduced-motion`.

## Pelos 10 princípios

- **Acerta**
  - **Compreensibilidade:** cada seção responde a uma pergunta, na ordem em que ela surge.
  - **Honestidade:** declara que o portfólio vem da agência anterior.
  - **Utilidade:** o FAQ elimina objeções antes do contato.
- **Pode melhorar**
  - **Honestidade dos números:** os marcos ($65M, $1.2B IPO) são do cliente, não do trabalho de design. A frase de contribuição ajuda, mas o número grande sugere causalidade.
  - **Discrição:** cards pastel + carrossel + fotos de missão espacial competem entre si em alguns trechos.

## Pontos de atenção contra as convenções travadas

- **"Client milestones" com números de 160px:** é dashboard de números/stats em destaque na home. Proibido. Levar a **estrutura da história** (título de 4 palavras + frase de contribuição), não o número gigante.
- **Raio de 28px:** contraria a tendência das outras cinco (0 a 10px). Precisa de decisão sua.
- **Cards pastel por cliente:** não é gradiente de mockup, mas é muita cor. Contra "neutros fazem o trabalho pesado".
- **Verde-limão como acento em botão e footer:** compatível com o micro-acento, desde que não vire área.

## Para o repertório

1. **Arco por perguntas do visitante** (quem são, por que vocês, já fizeram, funcionou, o quê, quem, objeções, contato). Por que funciona: a página antecipa a conversa de venda.
2. **Título de duas frases com virada.** Por que funciona: memorável e citável; cabe em card, em case e em slide.
3. **Carta assinada no lugar de "sobre".** Por que funciona: transforma credenciais em motivação e dá rosto.
4. **Experiência anterior declarada, com uma frase por empresa.** Por que funciona: resolve "estúdio novo" sem esconder nada.
5. **FAQ de objeções.** Por que funciona: responde "como vocês usam IA", "com quem vou falar", "quando chamar", o que hoje trava a decisão.
