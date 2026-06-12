# Neural Notes — Prompt de Construção para o Claude Code

> **Como usar:**
> 1. Coloque este arquivo, o `Neural Notes.dc.html` e o `notes-data.js` na pasta do seu projeto.
> 2. Cole TODO o conteúdo deste arquivo no campo de texto do Claude Code.
> 3. Diga ao Claude Code: *"Os arquivos `Neural Notes.dc.html` e `notes-data.js` estão na pasta. Use-os como blueprint e referência de dados."*
>
> **`Neural Notes.dc.html`** — o protótipo completo e funcional já validado. Contém: estrutura HTML exata das 3 telas, código completo da física do grafo (d3-force, rAF, globalAlpha), todos os handlers de interação (hover, drag, pan, zoom, painel lateral), sistema de cores, lógica de partículas e glow. Use como **blueprint linha a linha** — não como código a ser copiado (é formato proprietário DC/React), mas como referência de comportamento e estrutura.
>
> **`notes-data.js`** — seed de dados com 152 notas, 8 clusters, ~220 conexões com explicações em inglês. Use durante o desenvolvimento para testar o grafo antes de ter dados reais do banco. A Parte C deste prompt gera o conteúdo real em pt-br sobre o usuário.
>
> Sugestão de fluxo: comece pedindo `/writing-plans`, depois `/ui-ux-pro-max`, e mantenha `/systematic-debugging` à mão para o loop de render do Canvas.

---

## 0. Instrução direta ao Claude Code

Construa o aplicativo web **Neural Notes** descrito abaixo. Já existe um protótipo de alta fidelidade validado — **replique exatamente** a interface, as interações, a paleta e o comportamento do grafo neural especificados na Parte B. A Parte A é a visão de produto; a Parte B é a verdade visual/técnica que você deve seguir ao pixel. A Parte C popula o banco com notas reais sobre o usuário, em português do Brasil.

Não invente telas extras nem conteúdo de preenchimento. Comece pelo grafo neural (a peça mais complexa), depois Notas e Insights.

---

# PARTE A — Visão do Produto

## Visão
Neural Notes é um segundo cérebro pessoal. O usuário captura pensamentos, ideias, citações e reflexões — e a IA descobre as conexões invisíveis entre eles, transformando fragmentos isolados numa rede viva de conhecimento. Não é apenas um app de notas: é um espelho cognitivo que revela padrões no próprio pensamento do usuário ao longo do tempo.

## Funcionalidades Core

### 1. Captura de Notas
- Editor rich-text com suporte a markdown
- Captura rápida via hotkey global
- Suporta: texto livre, listas, citações, links, código, imagens
- Tags automáticas sugeridas por IA com base no conteúdo
- Metadata: data, contexto (trabalho, pessoal, leitura), fonte (manual, clip de URL, voz)
- Versioning: histórico de edições de cada nota

### 2. Análise de Conexões por IA (Claude API)
Ao clicar **"Descobrir Conexões"**, o sistema envia as notas ao Claude com um prompt estruturado que instrui:
- Identificar temas emergentes ("você retorna repetidamente ao tema X")
- Encontrar conexões diretas entre pares de notas, com explicação textual
- Detectar contradições/tensões internas no pensamento do usuário
- Sugerir perguntas que o usuário ainda não fez a si mesmo
- Identificar lacunas de conhecimento
- Agrupar notas em clusters temáticos com nome gerado automaticamente
- Score de "força de conexão" entre 0–100 para cada link
- Processamento incremental: analisa apenas notas novas/alteradas desde a última análise
- Cache de análises; rate limiting; queue de jobs

### 3. Visualização Neural — Grafo Interativo (SEÇÃO PRINCIPAL)
Ver especificação completa e obrigatória na **Parte B, seção 3**.

### 4. Dashboard de Insights
- Timeline de "evolução do pensamento" por mês
- "Nota mais conectada" (hub central)
- "Ideia órfã" (notas sem conexão)
- Heatmap de atividade (estilo GitHub contributions)
- Relatório semanal gerado por IA

### 5. Busca Semântica (V2)
- Busca por significado via embeddings (pgvector no Supabase)

### 6. Exportação e Sharing
- Exportar grafo como PNG/SVG
- Snapshot público do grafo (link sem login)
- Exportar notas como Markdown/PDF/Notion
- API pública (Obsidian, Notion, Roam)

## Arquitetura Técnica
- **Frontend:** Nuxt 3 + Vue 3. Rotas: `/brain` (grafo full-screen), `/dashboard` (editor + lista), `/insights`.
- **Componente-chave:** `/components/NeuralGraph.vue` — `d3-force` + `d3-zoom` + `d3-quadtree`, render em **Canvas 2D** via `requestAnimationFrame`, opacidades por `ctx.globalAlpha`, simulação em **Web Worker**.
- **Composables:** `useNotes.ts` (CRUD reativo), `useConnections.ts`, `useAI.ts`.
- **Backend:** server routes / Edge Functions. `POST /api/analyze`, `POST /api/embed`, `GET /api/insights`.
- **Banco (Supabase/PostgreSQL):**
  - `notes`: id, user_id, content, title, tags[], context, source, created_at, updated_at, embedding (vector)
  - `connections`: id, note_a_id, note_b_id, strength (0-100), kind ('link'|'tension'), explanation, created_at
  - `clusters`: id, user_id, name, color, note_ids[]
  - RLS ativado; Realtime subscriptions (grafo atualiza ao vivo ao salvar nota)
- **IA:** `claude-opus-4` para análises profundas, `claude-haiku-4-5` para tagging em tempo real. Output em JSON Schema para parsing seguro.

## Métricas de Sucesso (MVP)
- ≥10 notas na primeira semana · retorno D7 > 40% · ≥1 "momento aha" por usuário · análise < 8s para até 50 notas.

## MVP vs V2
- **MVP (~6 semanas):** editor básico, análise de conexões por IA, grafo neural interativo (hover, drag, zoom — d3-force + Canvas + rAF + globalAlpha), auth, busca por texto.
- **V2:** busca semântica com embeddings, app mobile, integração Obsidian/Notion, colaboração em tempo real, grafo 3D (Three.js), análise de voz.

---

# PARTE B — Especificação Exata da Interface (replicar fielmente)

> Esta parte descreve o protótipo já validado. Siga-a como fonte da verdade visual.

## 1. Design System

### Tipografia
- **Inter** (400/500/600/700) para toda a UI.
- **Lora** (400/500/600 + itálico) para o CORPO das notas (editor, snippets, painel lateral, relatório semanal). Esse contraste serif/sans é essencial.

### Tema (dark por padrão + toggle light) — tokens CSS
```css
/* DARK (padrão) */
--bg: #0a0b13;        --bg2: #0e1019;       --card: #131524;
--glass: rgba(19,21,38,0.72);  --glass2: rgba(24,26,46,0.55);
--border: rgba(136,146,255,0.13);  --border2: rgba(136,146,255,0.26);
--text: #e8e9f5;      --muted: #9aa1bd;     --faint: #62698a;
--accent: #8b93ff;    --accent-deep: #6366f1;
--amber: #f5b04c;     --amber-text: #1a1206;
--hov: rgba(139,147,255,0.09);

/* LIGHT */
--bg: #edeff7;        --bg2: #f6f7fc;       --card: #ffffff;
--glass: rgba(255,255,255,0.78);
--border: rgba(70,80,180,0.13);  --border2: rgba(70,80,180,0.26);
--text: #1c1e30;      --muted: #5a6080;     --faint: #989eba;
--accent: #5a63e8;    --accent-deep: #4f46e5;
--amber: #d97706;     --amber-text: #ffffff;
```
- Glassmorphism sutil: panels e tooltips usam `var(--glass)` + `backdrop-filter: blur(18-24px)` + borda `--border2`.
- Cantos arredondados (10–18px), sombras suaves (`0 18px 50px rgba(0,0,0,0.5)`).
- Easing sempre suave: `cubic-bezier(0.22, 1, 0.36, 1)`. Nada abrupto.

### Paletas de cluster (uma cor por tema)
Default **"Synapse"**: `#7c83ff #a78bfa #c084fc #fbbf24 #60a5fa #f472b6 #22d3ee #2dd4bf`. (No modo light, escurecer ~26%.)
Alternativas como tweak: **Aurora** (verdes/cianos), **Ember** (laranjas/rosas), **Mono** (índigos).

### Layout geral
- **Sidebar fixa à esquerda (224px):** logo (quadrado roxo com 3 "neurônios" brancos) + "Neural Notes / your second brain"; nav vertical: **Your Brain**, **Notes**, **Insights** (item ativo com fundo `--hov`); rodapé com toggle de tema e bloco de usuário ("Ana Moreira · N notes captured" → trocar pelo nome real do usuário).
- **Área principal** ocupa o resto, troca de view sem reload.

## 2. Telas

### Notes
- Coluna esquerda (338px): título "Notes" + contador, botão "+ New", campo de filtro, chips de filtro por cluster (scroll horizontal), lista de cartões (bolinha colorida do cluster + título + data; snippet em Lora, 2 linhas).
- Editor à direita: header com metadata + botões "Open in graph" e "Save"; título grande editável (27px, 650), linha de tags removíveis + "AI suggests:" com tags tracejadas clicáveis, textarea em **Lora 16px / line-height 1.8**; rodapé com versão e link "N connections — view in graph".

### Insights
- 4 cartões de stat no topo (notas, conexões, temas, streak de escrita).
- **Heatmap** de 26 semanas (grid 7 linhas, células 11px, 5 níveis de cor do accent) estilo GitHub.
- "Most connected note" (hub) com barra de força.
- "Orphan ideas" (lista de notas sem conexão).
- "Evolution of thought": barras empilhadas por mês, segmentadas por cor de cluster.
- "Open tensions": pares de notas que se contradizem.
- "Weekly reflection · generated by AI": parágrafo em Lora.

## 3. Grafo Neural "Your Brain" — STACK OBRIGATÓRIA (replicar exatamente)

### Renderização
- **Física:** `d3-force` (ou equivalente) com `forceManyBody` (repulsão), `forceLink` (atração, distância proporcional à força: ~`44 + (100-strength)*0.9`), `forceCenter` (gravidade ao centro) e `forceCollide` (anti-sobreposição). **Cada cluster tem um ponto-âncora** disposto em círculo, e os nós são puxados suavemente para a âncora do seu cluster (força ~0.005·alpha) — é o que cria os "lóbulos" temáticos.
- A simulação roda **continuamente** com `alphaTarget` baixo (decay até ~0.015–0.045) para manter o grafo "respirando", nunca totalmente parado. Adicionar leve ruído senoidal por nó (`Math.sin(now*speed + phase)`) para flutuação orgânica.
- **Render via Canvas 2D, NUNCA SVG**, dentro de um loop `requestAnimationFrame`. A cada frame, nessa ordem: `clearRect` → vinheta radial → poeira de fundo (parallax) → arestas → partículas → nós → rótulos. O ticker da física só atualiza posições; o desenho é do loop rAF.
- **`ctx.globalAlpha`** controla: (a) o **pulsar assíncrono** de cada nó (opacidade oscila com fase própria), (b) o **realce no hover** (vizinhos com alpha ~1, demais ~0.09), (c) o **fade das partículas** ao longo das arestas.
- **Hit-testing manual** (é Canvas): `d3-quadtree` ou cálculo de distância para achar nó/aresta sob o mouse.
- **Performance:** Canvas para 500+ nós; **Web Worker** roda a física e devolve posições à thread principal, que só desenha. Glow dos nós pré-renderizado em sprite de canvas (cache por cor). LOD: rótulos só aparecem conforme o zoom aumenta.

### Aparência dos nós e arestas
- **Nós** = notas. Raio ~`2.7 + sqrt(grau+1)*1.55` (notas mais conectadas são maiores). Cor = cor do cluster. Cada nó tem: halo/glow radial, corpo sólido, e um núcleo branco central (~34% do raio). Pulso = escala + opacidade oscilando com fase própria.
- **Arestas** = conexões da IA. Mais grossas e opacas quanto maior a `strength`. Conexões fortes (≥48) e com zoom suficiente são desenhadas com **leve ondulação de "corrente elétrica"** (offset senoidal animado ao longo do traçado). **Tensões** são vermelhas (`#fb7185`) e **tracejadas**.
- **Partículas** fluindo ao longo de cada aresta (quantidade ∝ strength), com alpha em `sin(t·π)` representando "pensamento ativo".
- **Fundo:** vinheta radial sutil + ~85 partículas de poeira com **parallax** (movem-se a ~45% da velocidade do grafo) e cintilação.

### Interações com mouse (todas obrigatórias)
- **Hover em nó:** realce do nó (anel + glow), tooltip glass com **tag do cluster + título + snippet (até 4 linhas, em Lora)**; vizinhos se iluminam, demais escurecem via `globalAlpha`. Rótulo do nó aparece.
- **Hover em aresta:** tooltip com a **explicação da IA** daquela conexão ("Estas duas notas se conectam porque…") + "strength N".
- **Click em nó:** abre **painel lateral deslizante** (à direita, ~396px, glass, animação `nnSlideIn`) **sem sair do grafo**, e dá um pan suave centralizando o nó. O painel mostra: chip do cluster, título, metadata (data · fonte · versão), corpo em Lora, tags, e a **lista de conexões** (cada uma com título clicável, barra de força + score, badge "tension" quando aplicável, e a explicação da IA). Botão "Open in editor".
- **Drag de nó:** fixa `fx`/`fy` durante o arraste, libera no `dragend`; a física reacomoda suavemente.
- **Scroll:** zoom in/out fluido (transform do Canvas, com easing até o alvo). **Drag em área vazia:** pan.
- **Click em área vazia:** deseleciona tudo, grafo volta ao estado "respirando".
- **Double-click:** reseta/enquadra a câmera (fit view). *(Opcional V2: double-click em cluster → "explosão" revelando notas individuais.)*

### Chrome da tela do grafo
- Canto superior esquerdo: título "Your Brain" + linha de stats (`N notes · M connections · K themes · last analysis …`).
- Canto superior direito: campo "Search your brain…" (busca destaca os nós correspondentes e escurece o resto) + botão âmbar **"Discover Connections"** (com ponto pulsante).
- Inferior esquerdo: **legenda** de clusters como pílulas glass clicáveis (cor + nome + contagem); clicar isola o cluster.
- Inferior direito: dica "scroll to zoom · drag to pan · drag nodes · double-click to reset".

### Fluxo "Discover Connections"
Ao clicar, mostrar overlay glass com spinner e passos encenados ("Reading N notes…" → "Embedding changed notes…" → "Scoring candidate pairs…" → "Detecting tensions and naming clusters…", barra de progresso). Ao concluir, **inserir as novas conexões no grafo brilhando em âmbar por alguns segundos** (flash decaindo) e exibir um toast ("3 new connections discovered · 1 tension detected"). No app real, isso corresponde a chamar `POST /api/analyze` (Claude) e fazer streaming/inserção incremental dos resultados. Não re-analisar notas que não mudaram.

---

# PARTE C — Popular o banco com notas sobre MIM (pt-br)

Antes de codar a UI, gere um **seed do banco** (`notes`, `connections`, `clusters`) com **conteúdo real em português do Brasil sobre mim**, baseado no que você sabe a meu respeito a partir das nossas conversas / memória / contexto deste projeto. Siga estas regras:

1. **Idioma:** todo o conteúdo das notas, títulos, nomes de cluster e explicações de conexão em **português do Brasil**, com voz pessoal e reflexiva (como anotações de um diário de ideias).
2. **Volume:** ~30–50 notas distribuídas em **6 a 8 clusters temáticos** que reflitam meus reais interesses, projetos, hábitos, leituras e questões recorrentes. Dê a cada cluster um nome curto e uma cor da paleta "Synapse".
3. **Formato de cada nota:** `título` curto + `conteúdo` de 1–3 frases (pode usar markdown leve), 2 tags, um `context` (trabalho/pessoal/leitura), uma `source` (manual/web clip/voz) e uma `created_at` espalhada pelos últimos ~6 meses (temas recentes mais perto de hoje).
4. **Conexões:** crie ~40–60 registros em `connections` ligando notas relacionadas, com `strength` 35–95 e uma `explanation` em pt-br no estilo *"Estas duas notas se conectam porque…"*. Inclua **2–3 conexões do tipo `tension`** (notas minhas que se contradizem). Marque **3–5 notas órfãs** (sem nenhuma conexão) de propósito.
5. **Hub:** garanta que uma nota seja claramente a mais conectada (o "centro" do meu pensamento).
6. **Insights derivados:** gere também o texto do **relatório semanal** em pt-br ("Esta semana você pensou muito sobre…") coerente com os dados acima.

> Se você não tiver informação suficiente sobre mim, **faça primeiro 5–8 perguntas** sobre meus interesses, profissão, leituras atuais, hábitos e questões que ando remoendo — e só então gere o seed. Não invente uma persona genérica.

---

# Guia de Skills (Claude Code)
Fluxo recomendado para cada página:
1. `/writing-plans` → plano antes de codar (descreva a stack obrigatória do grafo: d3-force + Canvas + requestAnimationFrame + globalAlpha + Web Worker).
2. `/ui-ux-pro-max` → layout e componentes seguindo a Parte B.
3. (codar)
4. `/systematic-debugging` → para o loop de render do Canvas e o hit-testing.
5. `/verification-before-completion` → checklist antes do deploy.

**Comece agora pela Parte C (seed do banco), depois o grafo `NeuralGraph.vue`.**
