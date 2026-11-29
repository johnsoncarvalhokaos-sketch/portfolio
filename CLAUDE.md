# Portfólio Johnson Carvalho

Portfólio de Senior Product Designer (healthcare, IA, enterprise). Home, 4 cases (Philips AI Assistant, PFCS, Brasil Bio Business × SEBRAE, Virtual Acute Care) e archive.

Stack: Astro, cases em markdown em `src/content/cases/`, CSS com tokens em CSS variables. Sem Tailwind, sem UI kit.

## Antes de qualquer mudança visual

1. Leia `docs/context.md`. Ele é a fonte das decisões visuais e do porquê de cada uma.
   - Enquanto `docs/context.md` não existir (Fase 2 pendente), não tome decisão visual nova. Pergunte.
2. Decisão não coberta pelo `context.md`: pergunte ao Johnson em vez de decidir sozinho.
3. Toda correção que o Johnson fizer na mão vira regra no `docs/context.md`.

## Tokens

- Proibido valor visual hardcoded fora de `src/styles/tokens.css`: cor, tamanho de fonte, line-height, tracking, espaçamento, raio, sombra, borda, duração, easing.
- Componentes e páginas usam só `var(--token)`.
- Precisou de um valor novo: adicione o token em `tokens.css`, com o papel dele, e avise o Johnson na mesma resposta.
- Os tokens atuais são provisórios de wireframe (escala de cinza). A Fase 2 substitui todos.

## Convenções travadas (não reabrir)

### Visual
- Base clara: superfícies off-white e branco. Neutros fazem o trabalho pesado.
- Verde `#3DD464` só como micro-acento, no máximo ~5% da superfície visível. Nunca como cor de texto sobre fundo claro (não passa AA).
- Títulos em PP Neue Montreal, corpo em Satoshi. Arquivos em `public/fonts/`. Se faltar arquivo, use fallback de sistema e avise. Nunca troque a fonte sem perguntar.
- Prêmios aparecem dentro de cada case, não em destaque na home.
- Proibido: cursor customizado, fundo de mockup com gradiente, efeito tilt 3D, dashboard de números ou stats.

### Copy
- Títulos de seção em sentence case (só a primeira letra maiúscula).
- Sem travessão (— ou –) em nenhum texto.
- Use os textos de `content/`. Não invente copy nem use lorem ipsum. Faltou texto: marcador visível `[TEXTO PENDENTE]`.
- Nunca invente métrica, número de resultado ou prêmio.

### Acessibilidade (mínimo inegociável)
- Contraste WCAG AA em todo texto.
- Foco visível e navegação completa por teclado.
- `alt` (ou `aria-label` em `role="img"`) em toda imagem com conteúdo; `alt=""` só em imagem decorativa.
- Toda animação e transição respeita `prefers-reduced-motion`.

## Forma padrão de iterar: loop de crítica

Vale para qualquer mudança visual.

1. Rode `npm run shots` (salva em `shots/`, larguras 1440 e 390).
2. Compare os screenshots com as referências em `references/` e com `docs/context.md`.
3. Critique com o checklist da skill **craft-design**:
   - no máximo 5 apontamentos por rodada, ordenados por impacto;
   - cada um com o problema, a linha do `context.md` ou item do checklist que ele contradiz, e a correção concreta;
   - sem "não gostei".
4. Corrija uma dimensão por rodada, nesta ordem: tipografia, grid e espaçamento, cor, imagem, motion.
5. Mostre o antes e depois da rodada.

Critério de parada: passa no checklist de craft sem apontamento de alto impacto, nas duas larguras, e o Johnson aprova.

## Como trabalhar

- Fases em ordem. Não avance de fase sem aprovação explícita do Johnson. Ao fim de cada fase, pare e resuma em poucas linhas.
- Mudanças pequenas e verificáveis. Nada de "melhorei o visual geral".
- Reutilize componentes de `src/components/`. Não recrie o que existe.
