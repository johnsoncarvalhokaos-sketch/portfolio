# Análise: primary.studio

Fonte: https://www.primary.studio/ (home e case Lovable), capturada em 01/12/2026.
Screenshots em `references/primary/`.

Legenda: **[medido]** = CSS computado via Playwright. **[estimado]** = olho no screenshot.

Foco desta análise, a pedido: **arco narrativo e estratégia de marca**, além das camadas visuais.

**Estilo em poucas palavras:** rápido, confiante, limpo, produto-como-serviço, energético.
**Estilo de UI:** Modern Minimal (Swiss) com acento neon e linguagem de produto SaaS (pricing, vagas, CTA fixo).

## 1. Estratégia

### Posicionamento em uma frase
"Blazing fast brand sprints for startups": identidade completa em duas semanas, por quem passou duas décadas em Pentagram e Milton Glaser.

### A ideia central
A Primary **transforma serviço em produto**. Branding vira "Brand Sprint", com prazo fixo (2 semanas), preço público (página Pricing), vagas limitadas por mês ("4 slots left for January") e CTA de reserva ("Reserve your spot").

### A tensão que a marca resolve
"Branding bom demora" contra "startup precisa de velocidade". A resposta vira o slogan da seção de credenciais: **"Your journey is short because ours was long."** A velocidade é justificada pela experiência, não por atalho.

### Voz
- Frases curtas, metáforas de corrida: "On your marks. Get set. Go-to-market.", "Sprint past the competition".
- Fala de benefício do cliente, não de processo: "Look 10x bigger", "Get to market faster", "Stand out from the crowd", "Raise a round", "Earn customer trust", "Save capital".
- Crença declarada em primeira pessoa: "At Primary, we believe exceptional branding is possible without the wait."

## 2. Arco narrativo da home

| # | Seção | Pergunta que responde | Texto-chave |
|---|---|---|---|
| 0 | Hero | O que vocês vendem? | "Blazing fast brand sprints for startups" + imagem de trabalho |
| 1 | Benefícios | O que eu ganho? | 3 rótulos sobre a imagem: "Look 10x bigger", "Get to market faster", "Stand out from the crowd" |
| 2 | Crença + oferta | Por que é diferente? | "we believe exceptional branding is possible without the wait. So we created Brand Sprints: timeless branding in just two weeks." + régua Kickoff ▸ Full Brand |
| 3 | Trabalho | Vocês entregam? | 4 cases em grade 2 × 2 (Lovable, Craft, Paper, Owner), só imagem + nome |
| 4 | Comparação | Por que agora? | "On your marks. Get set. Go-to-market." + barra "Them × You" + 6 benefícios em lista |
| 5 | Depoimento | Alguém confia? | Citação grande do Head of Design da Lovable, em fundo preto |
| 6 | Credenciais | Por que tão rápido? | "Your journey is short because ours was long." + Pentagram, Milton Glaser + logos (Nike, ESPN, Calendly...) + régua 2004 ▸ Now |
| 7 | CTA final | O que faço agora? | "Sprint past the competition" em botão gigante, com faixa de benefícios em marquee |

**A lógica do arco:** promessa, benefício, crença, prova visual, urgência, prova social, credencial, ação. A credencial vem **depois** da prova de trabalho, não antes: primeiro o visitante deseja, depois entende por que confiar.

### Case (Lovable)
Estrutura curta: nome + frase do produto do cliente ("Turn ideas into apps instantly, with no code.") + **Overview em um parágrafo** (problema, conceito, solução) + depoimento + "See more sprints". Quase todo o resto é imagem.

### Padrões de escrita reaproveitáveis
1. **Método com nome próprio** (Brand Sprint) e régua visual do processo (Kickoff ▸ Full Brand).
2. **Frase-virada de credencial:** "Your journey is short because ours was long."
3. **Benefícios como verbos do cliente:** "Raise a round", "Earn customer trust".
4. **Overview de case em um parágrafo:** contexto, ideia central, o que foi construído.
5. **Escassez honesta:** número de vagas no mês.

## 3. Elementos visuais

### Cores **[medido]**
| Papel | Valor |
|---|---|
| Fundo | `#FAFAFA` |
| Texto | `#0F0F0F` |
| Texto secundário | `#737370` (4,6:1 sobre `#FAFAFA`, no limite do AA) e `#838383` sobre preto |
| Seção escura | `#0F0F0F` |
| Superfície de apoio | `#E3E3DE` |
| Acento | verde-limão `#C8FF54` (barra "You", faixa do CTA, ícone de raio, glow) |

O verde-limão é o único croma da interface. Usado em barra de comparação, faixa e ícone: **micro-acento**, como o `#3DD464`.

### Tipografia **[medido]**
Família única: **Suisse Int'l**, peso **400** em tudo.

| Estilo | Tamanho / entrelinha | Tracking |
|---|---|---|
| H1 | 110 / 110 (1,0) | −4,4px (−0,04em) |
| CTA final | 70 / 70 | −2,45px (−0,035em) |
| Frase de seção | 60 / 69 (1,15) | −1,8px (−0,03em) |
| Depoimento | 44 / 52,8 (1,2) | −0,88px (−0,02em) |
| Parágrafo de apoio | 24 / 33,6 (1,4) | normal |
| Benefícios | 24 / 33,6 | normal |
| Rótulos em caixa alta | 14 / 15,4 | +0,7px (+0,05em) |
| Microtexto (vagas) | 10 / 10 | +0,1px |

- Um peso só. A hierarquia vem de tamanho e tracking.
- Mesma régua de tracking das outras referências: muito negativo no grande, positivo no pequeno em caixa alta.

### Grid **[medido]**
- Margem de 20px no desktop; texto de seção começa em x = 330 (coluna de leitura de 950px) com um ícone de pontos na coluna esquerda como "rótulo".
- Cases em grade 2 × 2 de imagens grandes, sem legenda além do nome.

### Imagens
- Cases mostrados como **peças de marca em contexto** (outdoor no metrô, objeto 3D, cartaz), não como telas.
- Rótulo do case em etiqueta branca pequena no canto inferior esquerdo (seta + "LOVABLE").

## 4. Detalhes

- **Raios [medido]:** pílulas de 50px na nav e no CTA, 40 a 80px em blocos, imagens sem raio.
- **Sombra:** só um glow verde `0 0 80px #C8FF54` no botão de CTA.
- **Ícone de pontos** (grade 3 × 3 de pontos em variações) como marcador de seção.
- **Réguas de processo e de tempo:** "Kickoff ▸ Full Brand" e "2004 ▸ Now", linhas finas com rótulo nas pontas.
- **Motion:** site em Framer; reveal e marquee de benefícios. Nenhuma regra `prefers-reduced-motion` encontrada.

## Pelos 10 princípios

- **Acerta**
  - **Compreensibilidade:** oferta, prazo e preço claros. A home vende uma coisa só.
  - **Minimalismo:** um peso de fonte, um acento, duas cores de fundo.
  - **Honestidade:** credencial nomeada (Pentagram, Milton Glaser) e depoimento com nome e cargo.
- **Pode melhorar**
  - **Honestidade:** "Look 10x bigger" é promessa sem evidência.
  - **Acessibilidade:** sem `prefers-reduced-motion`; secundário `#737370` no limite do AA.

## Pontos de atenção contra as convenções travadas

- **Base clara com micro-acento verde-limão:** é a referência mais próxima das suas convenções entre as sete.
- **Escassez e pricing:** fazem sentido para estúdio que vende serviço. Para portfólio de designer buscando posição, não se aplica. Decisão sua (ver pergunta sobre o tipo de site).
- **Nenhum número em destaque na home:** compatível com "nada de dashboard de stats".
- **Fonte:** Suisse Int'l 400. O projeto usa PP Neue Montreal (próxima em espírito, grotesca neutra) + Satoshi.

## Para o repertório

1. **Método com nome, prazo e régua visual.** Por que funciona: tira o processo do abstrato; o visitante vê começo, fim e duração.
2. **Credencial depois da prova, com frase-virada.** Por que funciona: "Your journey is short because ours was long" transforma senioridade em benefício para o cliente.
3. **Benefícios escritos como resultado do cliente.** Por que funciona: o visitante se vê na frase ("Raise a round"), em vez de ler o que a agência faz.
4. **Case = imagem em contexto + overview de um parágrafo.** Por que funciona: mostra a marca vivendo no mundo e explica a ideia em 30 segundos.
5. **Um acento verde só em ação e comparação.** Por que funciona: o verde vira sinônimo de "você" e de "comece aqui".
