# Neural Notes — Reformulation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reformulate the existing Neural Notes app to match the high-fidelity blueprint (`Neural Notes.dc.html`): a sidebar-shell layout with dark/light theming, a far richer neural graph (cluster lobes, breathing physics, dust parallax, electric-current edges, tension links, glow sprites), a real `/insights` page (heatmap, evolution bars, tensions, weekly AI report), AI-suggested tags, and a Brazilian-Portuguese personal seed about the user (Gregory Rodrigues).

**Architecture:** Keep the existing Nuxt 3 + Vue 3 + Supabase + Web-Worker-physics + Canvas-2D-render foundation. Layer on: (1) a CSS-custom-property design system with a `useTheme` toggle, (2) a persistent sidebar layout with three routes (`/brain`, `/dashboard`, `/insights`), (3) substantial graph-rendering upgrades inside `NeuralGraph.vue` and the worker, (4) a seed pipeline that populates the logged-in user's tables with pt-br content. The DB gains one column (`connections.kind`).

**Tech Stack:** Nuxt 3, Vue 3 `<script setup>`, TypeScript strict, Supabase (Postgres + RLS + Auth), d3-force / d3-zoom / d3-quadtree, Canvas 2D + `requestAnimationFrame`, Web Worker, Tailwind v3 (with CSS-variable-driven theme), Claude API (`claude-opus-4-8`), Vitest.

**What is reused as-is (do not rebuild):** `composables/useAuth.ts`, `composables/useNotes.ts`, `composables/useAuthHeaders.ts`, `lib/supabase.ts`, `lib/supabaseServer.ts`, `server/utils/requireUser.ts`, the Web Worker message-protocol shape, the SSR-safe lazy-`useSupabase()` pattern, and the existing Vitest setup.

---

## File Structure

**New files:**
- `supabase/migrations/002_kind_and_seed.sql` — adds `connections.kind`; no data.
- `assets/css/theme.css` — CSS custom properties for dark (`:root`) + light (`.light`).
- `composables/useTheme.ts` — reactive theme state, persisted to `localStorage`, applied as a class on `<html>`.
- `plugins/theme.client.ts` — applies the stored theme before paint (no flash).
- `layouts/default.vue` — the 224px sidebar shell used by `/dashboard` and `/insights`.
- `components/AppSidebar.vue` — logo, nav, footer (theme toggle + user block).
- `lib/clusterColors.ts` — the "Synapse" palette + light-mode darkening helper.
- `lib/seedData.ts` — the pt-br seed (clusters, notes, connections) as plain data.
- `server/api/seed.post.ts` — inserts the seed for the authenticated user (idempotent: only if they have 0 notes).
- `composables/useSeed.ts` — calls `/api/seed`, refreshes caches.
- `pages/insights.vue` — the full Insights screen.
- `components/insights/StatCards.vue`, `components/insights/ActivityHeatmap.vue`, `components/insights/EvolutionBars.vue`, `components/insights/OpenTensions.vue`, `components/insights/WeeklyReflection.vue` — Insights sub-components.
- `components/graph/DiscoverOverlay.vue` — the staged "Discover Connections" overlay + toast.
- `lib/graphSprites.ts` — glow-sprite cache (pre-rendered radial gradients per color).
- Test files listed per task.

**Modified files:**
- `types/index.ts` — add `kind` to `Connection`, `GraphEdge`, `AnalysisResult.connections`; extend `Insight`; add cluster-anchor fields.
- `tailwind.config.ts` — map Tailwind colors onto CSS variables so utilities follow the theme.
- `app.vue` — drop the hardcoded `dark` class and bg; load `theme.css`; render `<NuxtLayout>`.
- `workers/graphSimulation.worker.ts` — cluster anchors, breathing `alphaTarget`, collide force, per-node sinusoidal drift.
- `components/NeuralGraph.vue` — vignette, dust parallax, electric-current + tension edges, particles, glow-sprite nodes, white cores, LOD labels, edge-hover tooltips, search highlight, double-click fit, legend isolate.
- `components/NoteSidePanel.vue` — connections list with strength bars + tension badges + AI explanations + "Open in editor"; pan-to-center hook.
- `components/NoteEditor.vue` — AI-suggested tags row (dashed, clickable), `source` display, "view in graph" footer.
- `components/NoteCard.vue` — cluster dot color from the note's real cluster.
- `pages/brain.vue` — wire new graph chrome (search box, Discover button, legend, hints).
- `pages/dashboard.vue` — remove the Insights tab (now its own route); cluster filter chips.
- `server/api/analyze.post.ts` + `composables/useConnections.ts` — thread `kind` through persist.
- `server/api/insights.get.ts` — return heatmap buckets, evolution buckets, tensions, weekly report.
- `lib/prompts.ts` — instruct Claude to emit `kind` and AI tag suggestions.

---

## Cluster + seed definitions (used by Task 5)

Seven clusters in pt-br, reflecting Gregory (dev júnior; interesses: programação, IA, filosofia, produtividade; Huberman, *Cartas de um Estoico*, *Think Again*; hábitos: acordar cedo, academia, journaling, estudar 2h/dia; dúvidas existenciais/de carreira; construindo portfólio no GitHub):

| # | Nome do cluster | Cor (Synapse) | Tema |
|---|---|---|---|
| 0 | Código & Carreira Dev | `#7c83ff` | Programação, portfólio, ser dev júnior |
| 1 | Inteligência Artificial | `#60a5fa` | IA, LLMs, ferramentas |
| 2 | Estoicismo & Filosofia | `#a78bfa` | Sêneca, valores, sentido |
| 3 | Hábitos & Rotina | `#2dd4bf` | Acordar cedo, sistemas, disciplina |
| 4 | Aprendizado & Estudo | `#22d3ee` | Estudar 2h/dia, journaling, memória |
| 5 | Corpo & Energia | `#fbbf24` | Academia, Huberman, sono, foco |
| 6 | Dúvidas & Sentido | `#f472b6` | Questões existenciais e de carreira (HUB) |

Seed rules: ~40 notes spread across the 7 clusters; titles short + 1–3 sentence bodies in pt-br, reflective journal voice; 2 tags each; `context` ∈ {trabalho→`work`, pessoal→`personal`, leitura→`reading`}; `source` ∈ {`manual`,`clip`,`voice`}; `created_at` spread over the last ~6 months (recent themes = Código/IA nearer today). ~50 connections (`strength` 35–95) with pt-br explanations in the *"Estas duas notas se conectam porque…"* voice; **3 of kind `tension`**; **4 orphan notes** with zero connections; cluster **Dúvidas & Sentido** holds the single most-connected hub note ("Vale a pena seguir como dev?"). Exact content is authored in Task 5.

---

## Task 1: DB migration — `connections.kind`

**Files:**
- Create: `supabase/migrations/002_kind_and_seed.sql`

- [ ] **Step 1: Write the migration**

```sql
-- 002_kind_and_seed.sql
alter table connections
  add column kind text not null default 'link'
  check (kind in ('link','tension'));
```

- [ ] **Step 2: Apply in Supabase SQL editor**

Paste the file into Supabase → SQL Editor → Run. Expected: `Success. No rows returned`.

- [ ] **Step 3: Commit**

```bash
git add supabase/migrations/002_kind_and_seed.sql
git commit -m "feat(db): add connections.kind for link/tension edges"
```

---

## Task 2: Types — thread `kind`, extend Insight, cluster anchors

**Files:**
- Modify: `types/index.ts`

- [ ] **Step 1: Add `kind` to `Connection`**

In `Connection`, after `explanation: string` add:

```typescript
  kind: 'link' | 'tension'
```

- [ ] **Step 2: Add `kind` to `GraphEdge`** (after `explanation`):

```typescript
  kind: 'link' | 'tension'
```

- [ ] **Step 3: Add `kind` + AI tags to `AnalysisResult`**

In `AnalysisResult.connections[]` add `kind: 'link' | 'tension'`. After the `insights` block add:

```typescript
  suggested_tags: Array<{ note_id: string; tags: string[] }>
```

- [ ] **Step 4: Extend `Insight`**

Replace the `Insight` interface with:

```typescript
export interface Insight {
  total_notes: number
  total_connections: number
  total_themes: number
  writing_streak: number
  most_connected_note: (Note & { connection_count: number }) | null
  orphaned_notes: Note[]
  notes_this_week: number
  // 26 weeks × 7 days, each = note count on that day
  heatmap: number[][]
  // one bucket per month (last 6): { month: 'YYYY-MM', byCluster: Record<clusterId, count> }
  evolution: Array<{ month: string; byCluster: Record<string, number> }>
  tensions: Array<{ a: Note; b: Note; explanation: string }>
  weekly_report: string
  cluster_meta: Array<{ id: string; name: string; color: string }>
}
```

- [ ] **Step 5: Typecheck**

Run: `npx vue-tsc --noEmit`
Expected: errors only in files that consume the changed types (fixed in later tasks). No errors *inside* `types/index.ts`.

- [ ] **Step 6: Commit**

```bash
git add types/index.ts
git commit -m "feat(types): add kind, extend Insight, AI suggested tags"
```

---

## Task 3: Design system — CSS variables + theme toggle

**Files:**
- Create: `assets/css/theme.css`
- Create: `composables/useTheme.ts`
- Create: `plugins/theme.client.ts`
- Modify: `tailwind.config.ts`
- Modify: `app.vue`
- Test: `tests/composables/useTheme.test.ts`

- [ ] **Step 1: Write `assets/css/theme.css`**

```css
:root {
  --bg: #0a0b13;        --bg2: #0e1019;       --card: #131524;
  --glass: rgba(19,21,38,0.72);  --glass2: rgba(24,26,46,0.55);
  --border: rgba(136,146,255,0.13);  --border2: rgba(136,146,255,0.26);
  --text: #e8e9f5;      --muted: #9aa1bd;     --faint: #62698a;
  --accent: #8b93ff;    --accent-deep: #6366f1;
  --amber: #f5b04c;     --amber-text: #1a1206;
  --hov: rgba(139,147,255,0.09);
}
.light {
  --bg: #edeff7;        --bg2: #f6f7fc;       --card: #ffffff;
  --glass: rgba(255,255,255,0.78);  --glass2: rgba(255,255,255,0.55);
  --border: rgba(70,80,180,0.13);  --border2: rgba(70,80,180,0.26);
  --text: #1c1e30;      --muted: #5a6080;     --faint: #989eba;
  --accent: #5a63e8;    --accent-deep: #4f46e5;
  --amber: #d97706;     --amber-text: #ffffff;
  --hov: rgba(90,99,232,0.08);
}
html, body { background: var(--bg); color: var(--text); }
```

- [ ] **Step 2: Write `composables/useTheme.ts`**

```typescript
export function useTheme() {
  const theme = useState<'dark' | 'light'>('theme', () => 'dark')

  function apply(t: 'dark' | 'light') {
    if (import.meta.client) {
      document.documentElement.classList.toggle('light', t === 'light')
      localStorage.setItem('nn-theme', t)
    }
  }
  function set(t: 'dark' | 'light') { theme.value = t; apply(t) }
  function toggle() { set(theme.value === 'dark' ? 'light' : 'dark') }

  return { theme: readonly(theme), set, toggle }
}
```

- [ ] **Step 3: Write `plugins/theme.client.ts`**

```typescript
export default defineNuxtPlugin(() => {
  const stored = localStorage.getItem('nn-theme')
  const t: 'dark' | 'light' = stored === 'light' ? 'light' : 'dark'
  useTheme().set(t)
})
```

- [ ] **Step 4: Map Tailwind onto the variables**

In `tailwind.config.ts`, inside `theme.extend.colors`, add (keep the existing `neural` + `amber` keys):

```typescript
        bg: 'var(--bg)',
        bg2: 'var(--bg2)',
        card: 'var(--card)',
        ink: 'var(--text)',
        muted: 'var(--muted)',
        faint: 'var(--faint)',
        accent: 'var(--accent)',
        'accent-deep': 'var(--accent-deep)',
```

- [ ] **Step 5: Rework `app.vue`**

```vue
<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
import '~/assets/css/theme.css'
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Lora:ital,wght@0,400;0,600;1,400&display=swap');
*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { font-family: 'Inter', sans-serif; }
</style>
```

- [ ] **Step 6: Write `tests/composables/useTheme.test.ts`**

```typescript
import { describe, it, expect, beforeEach } from 'vitest'
import { useTheme } from '~/composables/useTheme'

describe('useTheme', () => {
  beforeEach(() => { document.documentElement.className = ''; localStorage.clear() })

  it('defaults to dark', () => {
    expect(useTheme().theme.value).toBe('dark')
  })
  it('toggle adds the light class and persists', () => {
    const t = useTheme(); t.set('dark'); t.toggle()
    expect(document.documentElement.classList.contains('light')).toBe(true)
    expect(localStorage.getItem('nn-theme')).toBe('light')
  })
})
```

> Note: `useState`/`readonly` are Nuxt auto-imports. The Vitest config aliases `~`; if these auto-imports are not registered in the test env, import them from `'vue'`/`'#imports'` as the existing tests do — match the pattern already used in `tests/composables/useNotes.test.ts`.

- [ ] **Step 7: Run tests**

Run: `npx vitest run tests/composables/useTheme.test.ts`
Expected: 2 passing.

- [ ] **Step 8: Commit**

```bash
git add assets/css/theme.css composables/useTheme.ts plugins/theme.client.ts tailwind.config.ts app.vue tests/composables/useTheme.test.ts
git commit -m "feat(theme): CSS-variable design system + dark/light toggle"
```

---

## Task 4: App shell — sidebar layout

**Files:**
- Create: `layouts/default.vue`
- Create: `components/AppSidebar.vue`
- Modify: `pages/dashboard.vue` (use the layout implicitly; remove its own outer chrome if duplicated)

- [ ] **Step 1: Write `components/AppSidebar.vue`**

```vue
<template>
  <aside class="w-56 flex-shrink-0 flex flex-col bg-bg2 border-r border-[var(--border)] h-screen sticky top-0">
    <!-- Brand -->
    <div class="flex items-center gap-2.5 px-4 py-4">
      <div class="w-8 h-8 rounded-lg bg-accent-deep flex items-center justify-center">
        <svg width="16" height="16" viewBox="0 0 16 16"><circle cx="4" cy="4" r="1.6" fill="#fff"/><circle cx="12" cy="5" r="1.6" fill="#fff"/><circle cx="8" cy="12" r="1.6" fill="#fff"/><path d="M4 4 L12 5 L8 12 Z" stroke="#fff" stroke-width="0.8" fill="none" opacity="0.5"/></svg>
      </div>
      <div class="leading-tight">
        <div class="text-ink font-semibold text-sm">Neural Notes</div>
        <div class="text-faint text-[11px]">your second brain</div>
      </div>
    </div>

    <!-- Nav -->
    <nav class="flex-1 px-2 py-2 space-y-1">
      <NuxtLink v-for="item in nav" :key="item.to" :to="item.to"
        class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors text-muted hover:text-ink"
        :class="{ 'bg-[var(--hov)] text-ink': isActive(item.to) }">
        <span>{{ item.icon }}</span> {{ item.label }}
      </NuxtLink>
    </nav>

    <!-- Footer -->
    <div class="px-3 py-3 border-t border-[var(--border)] space-y-3">
      <button @click="theme.toggle()" class="flex items-center gap-2 text-xs text-muted hover:text-ink transition-colors">
        <span>{{ theme.theme.value === 'dark' ? '🌙' : '☀️' }}</span>
        {{ theme.theme.value === 'dark' ? 'Modo escuro' : 'Modo claro' }}
      </button>
      <div class="text-xs">
        <div class="text-ink font-medium">{{ userName }}</div>
        <div class="text-faint">{{ noteCount }} notas capturadas</div>
      </div>
      <button @click="auth.logout()" class="text-[11px] text-faint hover:text-muted transition-colors">Sair</button>
    </div>
  </aside>
</template>

<script setup lang="ts">
const auth = useAuth()
const theme = useTheme()
const notes = useNotes()
const route = useRoute()

const userName = 'Gregory Rodrigues'
const noteCount = computed(() => notes.notes.value.length)
const nav = [
  { to: '/brain', label: 'Seu Cérebro', icon: '🧠' },
  { to: '/dashboard', label: 'Notas', icon: '📝' },
  { to: '/insights', label: 'Insights', icon: '📊' },
]
function isActive(to: string) { return route.path === to }
</script>
```

- [ ] **Step 2: Write `layouts/default.vue`**

```vue
<template>
  <div class="flex min-h-screen bg-bg text-ink font-sans">
    <AppSidebar v-if="showSidebar" />
    <main class="flex-1 min-w-0">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
// Landing + login render full-bleed without the sidebar
const showSidebar = computed(() => !['/', '/login'].includes(route.path))
</script>
```

- [ ] **Step 3: Trim `pages/dashboard.vue` outer chrome**

`pages/dashboard.vue` previously rendered a full-screen two-column shell. Remove its outermost `h-screen` wrapper conflicts so it lives inside the layout `<main>`. Keep its notes-list + editor columns; the brain link + logout now live in the sidebar (delete the duplicate links from the dashboard header). The Insights tab is removed in Task 11.

- [ ] **Step 4: Manual check**

Run: `npm run dev`, visit `/dashboard`. Expected: 224px sidebar on the left with nav highlighting the active route; theme toggle flips dark/light live.

- [ ] **Step 5: Commit**

```bash
git add layouts/default.vue components/AppSidebar.vue pages/dashboard.vue
git commit -m "feat(shell): sidebar layout with nav, theme toggle, user block"
```

---

## Task 5: Personal seed (Parte C) — pt-br content + insert pipeline

**Files:**
- Create: `lib/clusterColors.ts`
- Create: `lib/seedData.ts`
- Create: `server/api/seed.post.ts`
- Create: `composables/useSeed.ts`
- Test: `tests/lib/seedData.test.ts`

- [ ] **Step 1: Write `lib/clusterColors.ts`**

```typescript
export const SYNAPSE = [
  '#7c83ff', '#a78bfa', '#c084fc', '#fbbf24',
  '#60a5fa', '#f472b6', '#22d3ee', '#2dd4bf',
] as const

// Darken ~26% for light mode (multiply channels)
export function darken(hex: string, amount = 0.26): string {
  const n = parseInt(hex.slice(1), 16)
  const r = Math.round(((n >> 16) & 255) * (1 - amount))
  const g = Math.round(((n >> 8) & 255) * (1 - amount))
  const b = Math.round((n & 255) * (1 - amount))
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`
}
```

- [ ] **Step 2: Write `lib/seedData.ts`**

Author ~40 notes across the 7 clusters from the table above. Structure (use string keys `c0`..`c6` to wire connections before real UUIDs exist):

```typescript
export interface SeedCluster { key: string; name: string; color: string }
export interface SeedNote {
  key: string; cluster: string; title: string; content: string
  tags: [string, string]; context: 'work' | 'personal' | 'reading'
  source: 'manual' | 'clip' | 'voice'; daysAgo: number
}
export interface SeedConnection {
  a: string; b: string; strength: number
  kind: 'link' | 'tension'; explanation: string
}

export const SEED_CLUSTERS: SeedCluster[] = [
  { key: 'c0', name: 'Código & Carreira Dev', color: '#7c83ff' },
  { key: 'c1', name: 'Inteligência Artificial', color: '#60a5fa' },
  { key: 'c2', name: 'Estoicismo & Filosofia', color: '#a78bfa' },
  { key: 'c3', name: 'Hábitos & Rotina', color: '#2dd4bf' },
  { key: 'c4', name: 'Aprendizado & Estudo', color: '#22d3ee' },
  { key: 'c5', name: 'Corpo & Energia', color: '#fbbf24' },
  { key: 'c6', name: 'Dúvidas & Sentido', color: '#f472b6' },
]

export const SEED_NOTES: SeedNote[] = [
  // --- c0 Código & Carreira Dev ---
  { key: 'n_portfolio', cluster: 'c0', title: 'Portfólio é prova, não promessa',
    content: 'Recrutador não lê "sei React", ele abre o GitHub. Cada projeto no perfil vale mais que uma linha no currículo. Estou tratando este app como meu projeto-âncora.',
    tags: ['portfolio', 'carreira'], context: 'work', source: 'manual', daysAgo: 4 },
  { key: 'n_strict', cluster: 'c0', title: 'TypeScript strict me salva de mim mesmo',
    content: 'Ativar strict + noUncheckedIndexedAccess dói no começo, mas pega bug que eu nem sabia que existia. Prefiro o compilador gritando agora do que o usuário gritando depois.',
    tags: ['typescript', 'qualidade'], context: 'work', source: 'manual', daysAgo: 9 },
  // ... (author the rest of c0; ~6 notes total in this cluster)
  // --- c1 Inteligência Artificial ---
  { key: 'n_llm_parceiro', cluster: 'c1', title: 'A IA como parceira de pensamento',
    content: 'O valor não é a resposta pronta, é a pergunta melhor que ela me devolve. Uso o Claude pra rubber-duck quando travo num bug ou numa decisão.',
    tags: ['ia', 'produtividade'], context: 'work', source: 'manual', daysAgo: 3 },
  // ... (author ~6 notes for c1)
  // --- c2 Estoicismo & Filosofia ---
  { key: 'n_seneca_tempo', cluster: 'c2', title: 'Sêneca sobre o tempo',
    content: 'Guardamos dinheiro com unhas e dentes e gastamos as horas como se fossem infinitas. "Cartas de um Estoico" relê diferente cada vez — o texto fica parado, eu que mudo.',
    tags: ['estoicismo', 'tempo'], context: 'reading', source: 'manual', daysAgo: 20 },
  // ... (author ~6 notes for c2)
  // --- c3 Hábitos & Rotina ---
  { key: 'n_acordar_cedo', cluster: 'c3', title: 'Acordar cedo é proteger a manhã',
    content: 'A primeira hora do dia é a única que ninguém consegue me roubar. Se eu entrego ela ao celular, entrego o dia inteiro.',
    tags: ['rotina', 'foco'], context: 'personal', source: 'manual', daysAgo: 6 },
  // ... (author ~6 notes for c3)
  // --- c4 Aprendizado & Estudo ---
  { key: 'n_2h', cluster: 'c4', title: 'Duas horas de estudo, todo dia',
    content: 'Não é a maratona de fim de semana, é a constância no meio da semana. Duas horas focadas batem oito horas dispersas.',
    tags: ['estudo', 'constancia'], context: 'personal', source: 'manual', daysAgo: 5 },
  { key: 'n_journaling', cluster: 'c4', title: 'Journaling esvazia o cache mental',
    content: 'Despejar os pensamentos no papel para de fazer eles girarem em círculo na cabeça. É um git commit do que estou sentindo.',
    tags: ['journaling', 'clareza'], context: 'personal', source: 'manual', daysAgo: 8 },
  // ... (author ~6 notes for c4)
  // --- c5 Corpo & Energia ---
  { key: 'n_huberman_luz', cluster: 'c5', title: 'Luz do sol na primeira hora (Huberman)',
    content: 'Huberman insiste: luz solar nos olhos cedo regula o ritmo circadiano e o sono da noite seguinte. Comecei a tomar café na varanda em vez de na tela.',
    tags: ['sono', 'energia'], context: 'reading', source: 'voice', daysAgo: 7 },
  { key: 'n_academia', cluster: 'c5', title: 'Academia é manutenção, não estética',
    content: 'Treino menos pelo espelho e mais pela energia que sobra pro resto do dia. Corpo parado, cabeça travada.',
    tags: ['treino', 'energia'], context: 'personal', source: 'manual', daysAgo: 11 },
  // ... (author ~5 notes for c5)
  // --- c6 Dúvidas & Sentido (contém o HUB) ---
  { key: 'n_hub_vale_pena', cluster: 'c6', title: 'Vale a pena seguir como dev?',
    content: 'Tem dia que parece a melhor escolha da minha vida, tem dia que parece que escolhi a profissão mais saturada do planeta. A verdade provavelmente é que a dúvida nunca some de vez — ela só fica mais silenciosa.',
    tags: ['carreira', 'sentido'], context: 'personal', source: 'manual', daysAgo: 2 },
  // ... (author ~6 notes for c6; this cluster connects widely)
  // --- 4 ÓRFÃS (sem nenhuma conexão) ---
  { key: 'n_orf1', cluster: 'c3', title: 'Café depois das 14h sabota o sono',
    content: 'Cortei o café da tarde e durmo melhor. Pequeno ajuste, efeito desproporcional.',
    tags: ['sono', 'cafe'], context: 'personal', source: 'manual', daysAgo: 40 },
  // ... (author 3 more orphan notes: n_orf2..n_orf4 in varied clusters)
]

export const SEED_CONNECTIONS: SeedConnection[] = [
  { a: 'n_strict', b: 'n_portfolio', strength: 62, kind: 'link',
    explanation: 'Estas duas notas se conectam porque ambas tratam o código como vitrine: o portfólio mostra o que você faz, o strict garante que o que você mostra é sólido.' },
  { a: 'n_seneca_tempo', b: 'n_2h', strength: 71, kind: 'link',
    explanation: 'Estas duas notas se conectam porque as duas são sobre tratar o tempo como recurso finito — Sêneca diz para não desperdiçá-lo, e as 2h diárias são você reservando-o de propósito.' },
  { a: 'n_journaling', b: 'n_hub_vale_pena', strength: 68, kind: 'link',
    explanation: 'Estas duas notas se conectam porque o journaling é justamente onde a dúvida sobre a carreira é processada — nomear o medo no papel reduz ele pela metade.' },
  { a: 'n_huberman_luz', b: 'n_acordar_cedo', strength: 80, kind: 'link',
    explanation: 'Estas duas notas se conectam porque a recomendação do Huberman é o "porquê" fisiológico do hábito de acordar cedo que você já cultiva.' },
  // TENSION #1
  { a: 'n_llm_parceiro', b: 'n_2h', strength: 58, kind: 'tension',
    explanation: 'Há uma tensão real aqui: uma nota delega o pensamento à IA, a outra defende as horas de esforço próprio. Se a fricção do estudo é onde o aprendizado mora, o que exatamente está sendo terceirizado?' },
  // ... author ~46 more connections; ensure n_hub_vale_pena is the most-connected node,
  // include 2 more 'tension' edges, and leave the 4 orphan notes with zero references.
]
```

> The placeholder `// ...` comments above mark where the implementing agent authors the remaining real pt-br notes/connections following the exact same shape — this is content, not logic. Target totals: ~40 notes, ~50 connections, exactly 3 `tension`, exactly 4 orphans, `n_hub_vale_pena` as the clear hub (≥7 connections).

- [ ] **Step 3: Write `tests/lib/seedData.test.ts`** (validates the data is internally consistent)

```typescript
import { describe, it, expect } from 'vitest'
import { SEED_NOTES, SEED_CONNECTIONS, SEED_CLUSTERS } from '~/lib/seedData'

const keys = new Set(SEED_NOTES.map(n => n.key))

describe('seedData', () => {
  it('every connection references existing note keys', () => {
    for (const c of SEED_CONNECTIONS) {
      expect(keys.has(c.a)).toBe(true)
      expect(keys.has(c.b)).toBe(true)
    }
  })
  it('every note belongs to a defined cluster', () => {
    const cl = new Set(SEED_CLUSTERS.map(c => c.key))
    for (const n of SEED_NOTES) expect(cl.has(n.cluster)).toBe(true)
  })
  it('has exactly 3 tensions', () => {
    expect(SEED_CONNECTIONS.filter(c => c.kind === 'tension').length).toBe(3)
  })
  it('has at least 4 orphan notes', () => {
    const linked = new Set(SEED_CONNECTIONS.flatMap(c => [c.a, c.b]))
    expect(SEED_NOTES.filter(n => !linked.has(n.key)).length).toBeGreaterThanOrEqual(4)
  })
  it('hub note is the most connected', () => {
    const count = (k: string) => SEED_CONNECTIONS.filter(c => c.a === k || c.b === k).length
    const max = Math.max(...SEED_NOTES.map(n => count(n.key)))
    expect(count('n_hub_vale_pena')).toBe(max)
  })
})
```

- [ ] **Step 4: Run the test, then author content until it passes**

Run: `npx vitest run tests/lib/seedData.test.ts`
Expected after authoring: 5 passing.

- [ ] **Step 5: Write `server/api/seed.post.ts`**

```typescript
import { requireUser } from '~/server/utils/requireUser'
import { useSupabaseServer } from '~/lib/supabaseServer'
import { SEED_CLUSTERS, SEED_NOTES, SEED_CONNECTIONS } from '~/lib/seedData'

export default defineEventHandler(async (event) => {
  const userId = await requireUser(event)
  const supabase = useSupabaseServer()

  // Idempotent: only seed an empty account
  const { count } = await supabase.from('notes').select('id', { count: 'exact', head: true }).eq('user_id', userId)
  if ((count ?? 0) > 0) return { seeded: false, reason: 'account not empty' }

  const now = Date.now()
  const day = 86_400_000

  // Insert notes, capturing real UUIDs keyed by seed key
  const noteRows = SEED_NOTES.map(n => ({
    user_id: userId, title: n.title, content: n.content, tags: n.tags,
    context: n.context, source: n.source,
    created_at: new Date(now - n.daysAgo * day).toISOString(),
  }))
  const { data: inserted, error: nErr } = await supabase.from('notes').insert(noteRows).select('id')
  if (nErr || !inserted) throw createError({ statusCode: 500, message: nErr?.message ?? 'seed notes failed' })

  const keyToId = new Map<string, string>()
  SEED_NOTES.forEach((n, i) => keyToId.set(n.key, inserted[i]!.id))

  // Clusters
  const clusterRows = SEED_CLUSTERS.map(c => ({
    user_id: userId, name: c.name, color: c.color,
    note_ids: SEED_NOTES.filter(n => n.cluster === c.key).map(n => keyToId.get(n.key)!),
  }))
  const { error: cErr } = await supabase.from('clusters').insert(clusterRows)
  if (cErr) throw createError({ statusCode: 500, message: cErr.message })

  // Connections
  const connRows = SEED_CONNECTIONS.map(c => ({
    note_a_id: keyToId.get(c.a)!, note_b_id: keyToId.get(c.b)!,
    strength: c.strength, kind: c.kind, explanation: c.explanation,
  }))
  const { error: coErr } = await supabase.from('connections').insert(connRows)
  if (coErr) throw createError({ statusCode: 500, message: coErr.message })

  return { seeded: true, notes: inserted.length, connections: connRows.length }
})
```

- [ ] **Step 6: Write `composables/useSeed.ts`**

```typescript
export function useSeed() {
  const loading = useState('seed-loading', () => false)
  async function loadDemo() {
    loading.value = true
    try {
      await $fetch('/api/seed', { method: 'POST', headers: await useAuthHeaders() })
      await Promise.all([useNotes().fetchNotes(), useConnections().fetchConnections(), useConnections().fetchClusters()])
    } finally { loading.value = false }
  }
  return { loading: readonly(loading), loadDemo }
}
```

- [ ] **Step 7: Add a "Carregar notas de exemplo" button to the empty-state**

In `pages/dashboard.vue`, when `notes.length === 0`, render a button calling `useSeed().loadDemo()`.

- [ ] **Step 8: Manual check**

Log in with a fresh account, click "Carregar notas de exemplo". Expected: ~40 notes appear; `/brain` shows lobes.

- [ ] **Step 9: Commit**

```bash
git add lib/clusterColors.ts lib/seedData.ts server/api/seed.post.ts composables/useSeed.ts pages/dashboard.vue tests/lib/seedData.test.ts
git commit -m "feat(seed): pt-br personal seed (notes, clusters, connections) + loader"
```

---

## Task 6: Worker — cluster lobes + breathing physics

**Files:**
- Modify: `workers/graphSimulation.worker.ts`
- Test: `tests/workers/graphSimulation.test.ts` (add anchor-assignment test)

- [ ] **Step 1: Pass cluster anchors into the simulation**

In the worker's INIT handler, compute one anchor per distinct `cluster_id`, laid out on a circle centered at `(width/2, height/2)` radius `min(width,height)*0.32`:

```typescript
function computeAnchors(nodes: SimNode[], w: number, h: number) {
  const ids = [...new Set(nodes.map(n => n.cluster_id).filter(Boolean))] as string[]
  const anchors = new Map<string, { x: number; y: number }>()
  ids.forEach((id, i) => {
    const a = (i / ids.length) * Math.PI * 2
    anchors.set(id, { x: w / 2 + Math.cos(a) * Math.min(w, h) * 0.32,
                      y: h / 2 + Math.sin(a) * Math.min(w, h) * 0.32 })
  })
  return anchors
}
```

> `SimNode` must carry `cluster_id`; if it does not yet, add it to the worker's node type and to the `GraphNode` payload posted from `NeuralGraph.vue`.

- [ ] **Step 2: Add the anchor force + collide + breathing**

Replace the force setup so the simulation includes:

```typescript
simulation
  .force('charge', forceManyBody().strength(-90))
  .force('link', forceLink<SimNode, SimLink>(links).id(d => d.id)
      .distance(l => 44 + (100 - l.strength) * 0.9).strength(0.35))
  .force('collide', forceCollide<SimNode>().radius(d => d.radius + 4))
  .force('x', forceX<SimNode>(d => anchors.get(d.cluster_id ?? '')?.x ?? w / 2).strength(0.05))
  .force('y', forceY<SimNode>(d => anchors.get(d.cluster_id ?? '')?.y ?? h / 2).strength(0.05))
  .alphaDecay(0.02)
  .alphaTarget(0.02)   // never fully settles → "breathing"
simulation.stop()       // disable d3's internal timer; we tick manually
```

- [ ] **Step 3: Add per-node sinusoidal drift in the manual tick**

In the 16ms tick, after `simulation.tick()`, nudge each node by a tiny sine offset using a per-node `pulsePhase`/`pulseSpeed` and a monotonic clock:

```typescript
const t = performance.now() / 1000
for (const n of simNodes) {
  n.x += Math.sin(t * n.pulseSpeed + n.pulsePhase) * 0.12
  n.y += Math.cos(t * n.pulseSpeed + n.pulsePhase) * 0.12
}
```

- [ ] **Step 4: Add the anchor test**

```typescript
import { computeAnchors } from '~/workers/graphSimulation.worker'
it('computeAnchors makes one anchor per cluster on the circle', () => {
  const nodes = [{ cluster_id: 'a' }, { cluster_id: 'b' }, { cluster_id: 'a' }] as any
  const anchors = computeAnchors(nodes, 800, 600)
  expect(anchors.size).toBe(2)
})
```

(Export `computeAnchors` from the worker module for the test.)

- [ ] **Step 5: Run worker tests**

Run: `npx vitest run tests/workers/graphSimulation.test.ts`
Expected: existing tests + new one pass.

- [ ] **Step 6: Commit**

```bash
git add workers/graphSimulation.worker.ts tests/workers/graphSimulation.test.ts
git commit -m "feat(graph): cluster-anchor lobes, collide, breathing physics"
```

---

## Task 7: NeuralGraph render upgrade

**Files:**
- Create: `lib/graphSprites.ts`
- Modify: `components/NeuralGraph.vue`
- Test: `tests/lib/graphSprites.test.ts`

- [ ] **Step 1: Write `lib/graphSprites.ts`** (pre-rendered glow per color, cached)

```typescript
const cache = new Map<string, HTMLCanvasElement>()
export function glowSprite(color: string, radius: number): HTMLCanvasElement {
  const key = `${color}@${Math.round(radius)}`
  const hit = cache.get(key)
  if (hit) return hit
  const size = Math.ceil(radius * 6)
  const c = document.createElement('canvas')
  c.width = c.height = size
  const ctx = c.getContext('2d')!
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, color)
  g.addColorStop(0.4, color + '66')
  g.addColorStop(1, color + '00')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  cache.set(key, c)
  return c
}
```

- [ ] **Step 2: Draw order in the rAF loop**

Rewrite the draw function so each frame does, in order: `clearRect` → radial vignette → background dust (parallax) → edges → particles → nodes → labels (LOD). Apply the current `transform` (pan/zoom) before drawing world-space items.

Vignette:

```typescript
const vg = ctx.createRadialGradient(W/2, H/2, H*0.2, W/2, H/2, H*0.8)
vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.35)')
ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H)
```

Dust (init ~85 once, move at 45% of pan velocity, twinkle via `globalAlpha`):

```typescript
// dust: Array<{x,y,r,phase}> created once in onMounted
for (const d of dust) {
  ctx.globalAlpha = 0.15 + 0.15 * Math.sin(now * 0.001 + d.phase)
  ctx.beginPath(); ctx.arc(d.x + transform.x * 0.45, d.y + transform.y * 0.45, d.r, 0, 7); ctx.fill()
}
ctx.globalAlpha = 1
```

- [ ] **Step 3: Edges — strength width, electric current, tension styling**

```typescript
for (const e of edges) {
  const a = positions.get(e.source), b = positions.get(e.target); if (!a || !b) continue
  ctx.lineWidth = 0.4 + (e.strength / 100) * 2.2
  if (e.kind === 'tension') {
    ctx.strokeStyle = '#fb7185'; ctx.setLineDash([4, 4])
  } else {
    ctx.strokeStyle = edgeColor(e); ctx.setLineDash([])
  }
  ctx.globalAlpha = 0.12 + (e.strength / 100) * 0.4
  if (e.kind === 'link' && e.strength >= 48 && transform.k > 1.1) {
    // sine "current" — sample points along the segment with a perpendicular offset
    drawCurrentPath(ctx, a, b, now, e)
  } else {
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
  }
}
ctx.setLineDash([]); ctx.globalAlpha = 1
```

- [ ] **Step 4: Particles** — `n = round(strength/25)` particles per edge, position `t = (now*speed + offset) % 1`, alpha `sin(t*π)`.

- [ ] **Step 5: Nodes** — draw `glowSprite(color, r)` centered, then solid body, then white core at `r*0.34`. Pulse scale+alpha via `pulsePhase`/`pulseSpeed`. Apply hover dimming: neighbors α≈1, others α≈0.09 (reuse the existing `neighborIds` computed). Apply search dimming: matched nodes bright, rest dimmed.

- [ ] **Step 6: Labels (LOD)** — only draw a node's title when `transform.k > 1.4` (or it is hovered/selected).

- [ ] **Step 7: Edge hover tooltip** — extend hit-testing: if no node is hit, test edges via `pointToSegmentDist` (already in `lib/geometry.ts`); on hover show a glass tooltip with `e.explanation` + `strength {{e.strength}}` and a "tension" badge when `kind==='tension'`.

- [ ] **Step 8: Sprite test**

```typescript
import { glowSprite } from '~/lib/graphSprites'
it('caches sprites by color+radius', () => {
  const a = glowSprite('#7c83ff', 10); const b = glowSprite('#7c83ff', 10)
  expect(a).toBe(b)
})
```

(Runs under happy-dom which provides `document.createElement('canvas')`.)

- [ ] **Step 9: Run tests + manual check**

Run: `npx vitest run tests/lib/graphSprites.test.ts` → pass. `npm run dev` → `/brain` shows lobes, glowing nodes, dust, particles, red dashed tensions; hovering an edge shows the AI explanation.

- [ ] **Step 10: Commit**

```bash
git add lib/graphSprites.ts components/NeuralGraph.vue tests/lib/graphSprites.test.ts
git commit -m "feat(graph): vignette, dust parallax, current/tension edges, glow nodes, LOD labels, edge tooltips"
```

---

## Task 8: Side panel + graph interactions

**Files:**
- Modify: `components/NoteSidePanel.vue`
- Modify: `components/NeuralGraph.vue`
- Modify: `pages/brain.vue`

- [ ] **Step 1: Connections list in the panel**

In `NoteSidePanel.vue`, for the opened note, render each related connection: clickable title of the other note, a strength bar (`width: strength%`) + score, a red "tensão" badge when `kind==='tension'`, and the `explanation` in Lora. Add an "Abrir no editor" button emitting `openInEditor`.

- [ ] **Step 2: Pan-to-center on node click**

In `NeuralGraph.vue`, when a node is clicked, animate `transform` so the node moves to screen center (ease over ~400ms with `cubic-bezier(0.22,1,0.36,1)` feel via a manual lerp in the rAF loop). Emit `nodeClick` as today.

- [ ] **Step 3: Double-click = fit view**

On canvas `dblclick`, compute the bounding box of all node positions and animate `transform` to frame them with padding.

- [ ] **Step 4: Click empty space = deselect**

On a click that hit neither node nor edge, emit `deselect`; `brain.vue` sets `openedNote = null` and clears any cluster isolation.

- [ ] **Step 5: Legend isolate**

In `brain.vue`, render the cluster legend as glass pills (color dot + name + count). Clicking a pill sets an `isolatedClusterId`; pass it to `NeuralGraph` which dims nodes/edges not in that cluster. Clicking again clears it.

- [ ] **Step 6: Manual check**

Click a node → panel slides in, graph pans to center it, connections list shows bars + tension badges. Double-click → fits. Legend pill → isolates a lobe.

- [ ] **Step 7: Commit**

```bash
git add components/NoteSidePanel.vue components/NeuralGraph.vue pages/brain.vue
git commit -m "feat(graph): side panel connections, pan-to-center, fit view, legend isolate"
```

---

## Task 9: "Discover Connections" overlay + flash + toast

**Files:**
- Create: `components/graph/DiscoverOverlay.vue`
- Modify: `pages/brain.vue`
- Modify: `components/NeuralGraph.vue`

- [ ] **Step 1: Staged overlay**

`DiscoverOverlay.vue` shows a glass modal with a spinner, a progress bar, and staged step text cycling: `'Lendo {n} notas…'` → `'Pontuando pares candidatos…'` → `'Detectando tensões e nomeando clusters…'`. Drive the stages off the real request lifecycle (start when `analyzing` flips true; advance on a timer; complete when results arrive).

- [ ] **Step 2: Amber flash on new edges**

After `runAnalysis()` resolves, diff the new connection ids against the previous set; pass the new ids to `NeuralGraph` as `flashEdgeIds`. In the draw loop, draw those edges in `--amber` with a decaying alpha for ~2.5s, then clear.

- [ ] **Step 3: Toast**

Show a toast: `'{x} novas conexões descobertas · {y} tensão(ões) detectada(s)'`, auto-dismiss after 4s.

- [ ] **Step 4: Manual check**

Click "Descobrir Conexões" (needs a real `ANTHROPIC_API_KEY`). Overlay steps play; new edges flash amber; toast appears. If no key, the existing `connections.error` surfaces instead — verify that path too.

- [ ] **Step 5: Commit**

```bash
git add components/graph/DiscoverOverlay.vue pages/brain.vue components/NeuralGraph.vue
git commit -m "feat(graph): staged discover overlay, amber edge flash, result toast"
```

---

## Task 10: Notes screen — AI tags, Lora body, cluster filter

**Files:**
- Modify: `components/NoteEditor.vue`
- Modify: `components/NoteCard.vue`
- Modify: `pages/dashboard.vue`
- Modify: `lib/prompts.ts`
- Modify: `server/api/analyze.post.ts`, `composables/useConnections.ts`

- [ ] **Step 1: AI-suggested tags row**

In `NoteEditor.vue`, below the existing tags, render an "A IA sugere:" row of dashed-border pills from `note`-scoped suggestions; clicking one adds it to `localTags` and saves. Source the suggestions from `AnalysisResult.suggested_tags` persisted on the note (store as a transient client map keyed by note id from the last analysis; no schema change required for MVP).

- [ ] **Step 2: Body in Lora** — confirm the textarea uses `font-serif text-base leading-[1.8]` (Lora). Already serif; set line-height to 1.8.

- [ ] **Step 3: NoteCard cluster dot** — color the leading dot by the note's cluster color (look up via `useConnections().clusters`), fallback `#4b5563`.

- [ ] **Step 4: Cluster filter chips** — in `dashboard.vue`, render horizontally-scrolling chips (one per cluster + "Todos"); selecting one filters the note list to that cluster's `note_ids`.

- [ ] **Step 5: Thread `kind` + tags through analyze**

In `lib/prompts.ts`, instruct Claude to (a) set `kind` to `'tension'` for contradictory pairs else `'link'`, and (b) return `suggested_tags`. In `analyze.post.ts` keep parsing `AnalysisResult` (now with `kind`/`suggested_tags`). In `useConnections.ts` `persistAnalysis`, insert `kind` on each connection row.

- [ ] **Step 6: Manual check** — editor shows dashed AI tags; cards show cluster-colored dots; chips filter the list.

- [ ] **Step 7: Commit**

```bash
git add components/NoteEditor.vue components/NoteCard.vue pages/dashboard.vue lib/prompts.ts server/api/analyze.post.ts composables/useConnections.ts
git commit -m "feat(notes): AI-suggested tags, Lora body, cluster filter chips, persist kind"
```

---

## Task 11: Insights page

**Files:**
- Create: `pages/insights.vue`
- Create: `components/insights/StatCards.vue`, `ActivityHeatmap.vue`, `EvolutionBars.vue`, `OpenTensions.vue`, `WeeklyReflection.vue`
- Modify: `server/api/insights.get.ts`
- Modify: `lib/prompts.ts` (weekly report generation)
- Remove the Insights tab logic from `pages/dashboard.vue`
- Test: `tests/server/insights.test.ts` (pure bucketing helpers)

- [ ] **Step 1: Extract bucketing helpers** into `server/utils/insightBuckets.ts`:

```typescript
import type { Note, Connection } from '~/types'

export function buildHeatmap(notes: Note[], now = new Date()): number[][] {
  const weeks = 26
  const grid: number[][] = Array.from({ length: weeks }, () => Array(7).fill(0))
  const start = new Date(now); start.setDate(start.getDate() - weeks * 7)
  for (const n of notes) {
    const d = new Date(n.created_at)
    const diffDays = Math.floor((d.getTime() - start.getTime()) / 86_400_000)
    if (diffDays < 0 || diffDays >= weeks * 7) continue
    const w = Math.floor(diffDays / 7), day = diffDays % 7
    grid[w]![day]!++
  }
  return grid
}

export function buildEvolution(notes: Note[], clusters: { id: string; note_ids: string[] }[], now = new Date()) {
  const months: string[] = []
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
    months.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`)
  }
  const noteCluster = new Map<string, string>()
  for (const c of clusters) for (const id of c.note_ids) noteCluster.set(id, c.id)
  return months.map(month => {
    const byCluster: Record<string, number> = {}
    for (const n of notes) {
      if (n.created_at.slice(0, 7) !== month) continue
      const c = noteCluster.get(n.id) ?? 'none'
      byCluster[c] = (byCluster[c] ?? 0) + 1
    }
    return { month, byCluster }
  })
}
```

- [ ] **Step 2: Test the helpers**

```typescript
import { describe, it, expect } from 'vitest'
import { buildHeatmap, buildEvolution } from '~/server/utils/insightBuckets'

describe('insightBuckets', () => {
  it('heatmap is 26x7', () => {
    const g = buildHeatmap([])
    expect(g.length).toBe(26); expect(g[0]!.length).toBe(7)
  })
  it('counts a note in the right week', () => {
    const now = new Date('2026-06-11')
    const notes = [{ id: '1', created_at: '2026-06-10T00:00:00Z' } as any]
    const g = buildHeatmap(notes, now)
    const total = g.flat().reduce((a, b) => a + b, 0)
    expect(total).toBe(1)
  })
  it('evolution returns 6 months', () => {
    expect(buildEvolution([], []).length).toBe(6)
  })
})
```

Run: `npx vitest run tests/server/insights.test.ts` → 3 pass.

- [ ] **Step 3: Expand `server/api/insights.get.ts`** to return the full `Insight` shape: fetch the user's notes, connections, clusters; compute `total_themes = clusters.length`, `writing_streak` (consecutive days up to today with ≥1 note), `most_connected_note` (+ `connection_count`), `orphaned_notes`, `heatmap`, `evolution`, `tensions` (connections where `kind==='tension'`, joined to both notes), and `weekly_report` (call Claude with a short pt-br prompt summarizing the week; cache for the day; on failure return a deterministic fallback sentence). Include `cluster_meta` for the evolution legend.

- [ ] **Step 4: Build the sub-components**
  - `StatCards.vue` — four glass cards: notas, conexões, temas, streak.
  - `ActivityHeatmap.vue` — 26×7 grid, 11px cells, 5 accent levels by count (0 → faint, ≥4 → full accent).
  - `EvolutionBars.vue` — one stacked bar per month, segments colored by `cluster_meta` color.
  - `OpenTensions.vue` — list of `tensions` pairs (both titles + explanation, red accent).
  - `WeeklyReflection.vue` — `weekly_report` paragraph in Lora.

- [ ] **Step 5: Assemble `pages/insights.vue`** (uses the default layout; fetches once on mount with auth headers).

- [ ] **Step 6: Remove the Insights tab** from `dashboard.vue` (the tab bar + `InsightsDashboard` usage); `InsightsDashboard.vue` may be deleted or left unused.

- [ ] **Step 7: Manual check** — `/insights` shows stat cards, a GitHub-style heatmap, stacked evolution bars, open tensions, and a pt-br weekly paragraph.

- [ ] **Step 8: Commit**

```bash
git add pages/insights.vue components/insights server/api/insights.get.ts server/utils/insightBuckets.ts lib/prompts.ts pages/dashboard.vue tests/server/insights.test.ts
git commit -m "feat(insights): heatmap, evolution bars, tensions, weekly AI report page"
```

---

## Task 12: Brain page chrome

**Files:**
- Modify: `pages/brain.vue`

- [ ] **Step 1: Top-left title + stats** — "Seu Cérebro" + `{n} notas · {m} conexões · {k} temas · última análise {data}`.
- [ ] **Step 2: Top-right** — "Buscar no seu cérebro…" input (binds a `searchQuery` passed to `NeuralGraph` for highlight/dim) + amber "Descobrir Conexões" button with a pulsing dot.
- [ ] **Step 3: Bottom-left** — cluster legend pills (from Task 8).
- [ ] **Step 4: Bottom-right** — hint text: "scroll: zoom · arraste: mover · arraste nós · 2 cliques: enquadrar".
- [ ] **Step 5: Manual check** — all four corners render; search highlights matching nodes and dims the rest.
- [ ] **Step 6: Commit**

```bash
git add pages/brain.vue
git commit -m "feat(brain): graph chrome — search, discover, legend, hints"
```

---

## Task 13: Verify + build + final review

**Files:** none (verification only)

- [ ] **Step 1: Typecheck** — `npx vue-tsc --noEmit` → 0 errors.
- [ ] **Step 2: Tests** — `npx vitest run` → all green.
- [ ] **Step 3: Build** — `npm run build` → `✨ Build complete!`.
- [ ] **Step 4: Smoke test** — `npm run dev`: fresh login → "Carregar notas de exemplo" → `/brain` lobes + interactions → `/insights` populated → theme toggle persists across reloads.
- [ ] **Step 5: Final review** — re-read Parte B section by section; confirm each interaction (hover node/edge, drag, pan, zoom, click, double-click, legend isolate, discover overlay, flash, toast) is implemented. List any gaps.
- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "chore: verify reformulation — typecheck, tests, build green"
```

---

## Self-Review (against Parte A/B/C)

**Spec coverage:**
- Design tokens / dark+light / Lora → Task 3. ✓
- Sidebar shell (224px, nav, user block, theme toggle) → Task 4. ✓
- Cluster lobes / breathing / collide / sine drift → Task 6. ✓
- Canvas draw order, vignette, dust parallax, glow sprites, white core, LOD, particles, current edges, **tension red dashed** → Task 7. ✓
- Hover node + edge tooltips, neighbor dimming → Task 7. ✓
- Side panel connections + pan-to-center, drag, double-click fit, empty deselect, legend isolate → Task 8. ✓
- Discover overlay stages + amber flash + toast → Task 9. ✓
- Notes: AI dashed tags, Lora body, cluster filter chips → Task 10. ✓
- Insights: 4 stats, heatmap, hub, orphans, evolution bars, open tensions, weekly AI report → Task 11. ✓
- Brain chrome (4 corners, search highlight) → Task 12. ✓
- DB `kind` for tensions → Task 1; threaded through analyze/persist → Task 10. ✓
- **Parte C** pt-br personal seed (7 clusters, ~40 notes, ~50 connections, 3 tensions, 4 orphans, hub) → Task 5. ✓

**Deferred to V2 (explicitly out of MVP per Parte A):** semantic search / pgvector usage, global hotkey quick-capture, note versioning history UI, voice source capture, export PNG/SVG/Markdown, public snapshot links, Obsidian/Notion API, incremental "only changed notes" analysis (current analyze re-scores all), 3D graph. Drag already fixes `fx/fy`; "explosão" of a cluster on double-click is V2 (double-click = fit view in MVP).

**Type consistency:** `kind: 'link' | 'tension'` is identical across `Connection`, `GraphEdge`, `AnalysisResult.connections`, `SeedConnection`, and the `connections.kind` DB check. `Insight` shape in Task 2 matches the fields produced in Task 11.
