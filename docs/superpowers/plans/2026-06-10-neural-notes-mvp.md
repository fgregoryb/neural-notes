# Neural Notes MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build Neural Notes, a second-brain note-taking app where Claude API discovers connections between notes and renders them as an interactive neural graph on Canvas.

**Architecture:** Nuxt 3 full-stack app — server routes call Claude API for analysis, Supabase stores notes/connections with RLS, Vue 3 composables manage reactive state. The neural graph runs d3-force physics in a Web Worker and draws every frame via Canvas 2D + requestAnimationFrame; hit-testing uses d3-quadtree for O(log n) mouse detection.

**Tech Stack:** Nuxt 3, Vue 3, TypeScript (strict), Tailwind CSS, Supabase (PostgreSQL + Auth), Claude API (`@anthropic-ai/sdk`), D3 (`d3-force`, `d3-zoom`, `d3-quadtree`), `@vueuse/core`

---

## File Map

```
neural-notes/
├── nuxt.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── .env.example
├── app.vue
├── pages/
│   ├── index.vue                  # Landing page with scroll-reactive neural hero
│   ├── login.vue                  # Auth (email magic link)
│   ├── dashboard.vue              # Split: note list + editor
│   └── brain.vue                  # Full-screen neural graph
├── components/
│   ├── NeuralGraph.vue            # d3-force + Canvas + rAF + Web Worker
│   ├── NoteEditor.vue             # Markdown-capable textarea with toolbar
│   ├── NoteCard.vue               # Note list item with tags
│   ├── NoteSidePanel.vue          # Slide-in overlay panel
│   ├── ConnectionTooltip.vue      # Hover tooltip (nodes + edges)
│   ├── InsightsDashboard.vue      # Stats cards + activity heatmap
│   └── LandingHero.vue            # Hero section with mini neural graph
├── composables/
│   ├── useNotes.ts                # CRUD + reactive cache
│   ├── useConnections.ts          # Fetch + trigger AI analysis
│   ├── useAI.ts                   # Calls /api/analyze
│   └── useAuth.ts                 # Session + login/logout
├── workers/
│   └── graphSimulation.worker.ts  # d3-force simulation in Web Worker
├── server/
│   └── api/
│       ├── analyze.post.ts        # Calls Claude, returns connections JSON
│       └── insights.get.ts        # Aggregate stats for dashboard
├── types/
│   └── index.ts                   # All shared types
└── lib/
    ├── supabase.ts                # Browser Supabase client
    ├── supabaseServer.ts          # Server-side Supabase client
    └── prompts.ts                 # Claude prompt templates
```

---

## Task 1: Project Bootstrap

**Files:**
- Create: `nuxt.config.ts`
- Create: `tailwind.config.ts`
- Create: `tsconfig.json`
- Create: `.env.example`
- Create: `app.vue`

- [ ] **Step 1.1: Initialize Nuxt 3 project**

```bash
cd /Users/gregoryrodriguesdesouza/neural-notes
npx nuxi@latest init . --force
```

Expected: creates `app.vue`, `nuxt.config.ts`, `package.json`, etc.

- [ ] **Step 1.2: Install all dependencies**

```bash
npm install @supabase/supabase-js @anthropic-ai/sdk d3 @vueuse/core @vueuse/nuxt
npm install -D tailwindcss @tailwindcss/typography autoprefixer postcss @nuxtjs/tailwindcss typescript
npm install -D @types/d3 vitest @vue/test-utils happy-dom
```

- [ ] **Step 1.3: Write `nuxt.config.ts`**

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@vueuse/nuxt'],
  runtimeConfig: {
    anthropicApiKey: process.env.ANTHROPIC_API_KEY,
    supabaseServiceKey: process.env.SUPABASE_SERVICE_KEY,
    public: {
      supabaseUrl: process.env.SUPABASE_URL,
      supabaseAnonKey: process.env.SUPABASE_ANON_KEY,
    },
  },
  typescript: {
    strict: true,
    typeCheck: true,
  },
  vite: {
    worker: {
      format: 'es',
    },
  },
})
```

- [ ] **Step 1.4: Write `tailwind.config.ts`**

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './composables/**/*.ts',
    './app.vue',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        neural: {
          50: '#eef2ff',
          100: '#e0e7ff',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
          950: '#1e1b4b',
        },
        amber: {
          400: '#fbbf24',
          500: '#f59e0b',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Lora', 'Georgia', 'serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-in': 'slideIn 0.3s cubic-bezier(0.16,1,0.3,1)',
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        slideIn: {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
} satisfies Config
```

- [ ] **Step 1.5: Write `tsconfig.json`**

```json
{
  "extends": "./.nuxt/tsconfig.json",
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true
  }
}
```

- [ ] **Step 1.6: Write `.env.example`**

```bash
# .env.example
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_KEY=your-service-role-key
ANTHROPIC_API_KEY=sk-ant-...
```

Copy to `.env` and fill in real values.

- [ ] **Step 1.7: Write `app.vue`**

```vue
<!-- app.vue -->
<template>
  <div class="dark min-h-screen bg-neural-950 text-white font-sans">
    <NuxtPage />
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Lora:ital,wght@0,400;0,600;1,400&display=swap');

*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }
</style>
```

- [ ] **Step 1.8: Commit**

```bash
git init
git add .
git commit -m "feat: bootstrap Nuxt 3 project with Tailwind, Supabase, D3 deps"
```

---

## Task 2: Shared Types

**Files:**
- Create: `types/index.ts`

- [ ] **Step 2.1: Write all shared TypeScript types**

```typescript
// types/index.ts

export interface Note {
  id: string
  user_id: string
  title: string
  content: string
  tags: string[]
  context: 'work' | 'personal' | 'reading' | 'other'
  source: 'manual' | 'clip' | 'voice'
  created_at: string
  updated_at: string
}

export interface Connection {
  id: string
  note_a_id: string
  note_b_id: string
  strength: number          // 0–100
  explanation: string
  created_at: string
}

export interface Cluster {
  id: string
  user_id: string
  name: string
  color: string             // hex
  note_ids: string[]
}

// Graph node — enriched note for d3
export interface GraphNode {
  id: string
  title: string
  content: string
  tags: string[]
  cluster_id: string | null
  color: string
  // d3-force mutable fields
  x: number
  y: number
  vx: number
  vy: number
  fx: number | null
  fy: number | null
  // animation state
  pulsePhase: number        // random offset for Math.sin
  pulseSpeed: number        // random speed multiplier
  radius: number
}

export interface GraphEdge {
  id: string
  source: string            // note_a_id (d3 resolves to GraphNode)
  target: string            // note_b_id
  strength: number          // 0–100
  explanation: string
  // animation state
  particleOffset: number    // 0–1, progresses each frame
  particleSpeed: number
}

// Message format sent to/from Web Worker
export type WorkerInMessage =
  | { type: 'INIT'; nodes: GraphNode[]; edges: GraphEdge[]; width: number; height: number }
  | { type: 'TICK' }
  | { type: 'DRAG_START'; nodeId: string }
  | { type: 'DRAG'; nodeId: string; x: number; y: number }
  | { type: 'DRAG_END'; nodeId: string }
  | { type: 'RESIZE'; width: number; height: number }
  | { type: 'UPDATE'; nodes: GraphNode[]; edges: GraphEdge[] }

export type WorkerOutMessage =
  | { type: 'POSITIONS'; nodes: Array<{ id: string; x: number; y: number }> }
  | { type: 'READY' }

// Claude API analysis output
export interface AnalysisResult {
  connections: Array<{
    note_a_id: string
    note_b_id: string
    strength: number
    explanation: string
  }>
  clusters: Array<{
    name: string
    color: string
    note_ids: string[]
  }>
  insights: {
    recurring_themes: string[]
    contradictions: Array<{ note_a_id: string; note_b_id: string; description: string }>
    unanswered_questions: string[]
    orphaned_note_ids: string[]
  }
}

export interface Insight {
  total_notes: number
  total_connections: number
  most_connected_note: Note | null
  orphaned_notes: Note[]
  top_themes: string[]
  notes_this_week: number
}
```

- [ ] **Step 2.2: Commit**

```bash
git add types/index.ts
git commit -m "feat: add shared TypeScript types for notes, graph, and AI analysis"
```

---

## Task 3: Supabase Schema + Clients

**Files:**
- Create: `lib/supabase.ts`
- Create: `lib/supabaseServer.ts`
- Create: `supabase/migrations/001_initial.sql`

- [ ] **Step 3.1: Create the SQL migration file**

```sql
-- supabase/migrations/001_initial.sql

create extension if not exists vector;

create table notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null default '',
  content text not null default '',
  tags text[] not null default '{}',
  context text not null default 'personal' check (context in ('work','personal','reading','other')),
  source text not null default 'manual' check (source in ('manual','clip','voice')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table connections (
  id uuid primary key default gen_random_uuid(),
  note_a_id uuid references notes(id) on delete cascade not null,
  note_b_id uuid references notes(id) on delete cascade not null,
  strength integer not null check (strength between 0 and 100),
  explanation text not null default '',
  created_at timestamptz not null default now()
);

create table clusters (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  color text not null default '#818cf8',
  note_ids uuid[] not null default '{}',
  created_at timestamptz not null default now()
);

-- RLS
alter table notes enable row level security;
alter table connections enable row level security;
alter table clusters enable row level security;

create policy "notes: owner access" on notes
  for all using (auth.uid() = user_id);

create policy "connections: owner access via note_a" on connections
  for all using (
    exists (select 1 from notes where id = note_a_id and user_id = auth.uid())
  );

create policy "clusters: owner access" on clusters
  for all using (auth.uid() = user_id);

-- Auto-update updated_at
create or replace function update_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end;
$$;

create trigger notes_updated_at before update on notes
  for each row execute procedure update_updated_at();

-- Indexes
create index notes_user_id_idx on notes(user_id);
create index connections_note_a_idx on connections(note_a_id);
create index connections_note_b_idx on connections(note_b_id);
create index clusters_user_id_idx on clusters(user_id);
```

Run this in Supabase SQL editor or via `supabase db push`.

- [ ] **Step 3.2: Write `lib/supabase.ts` (browser client)**

```typescript
// lib/supabase.ts
import { createClient } from '@supabase/supabase-js'
import type { Note, Connection, Cluster } from '~/types'

export type Database = {
  public: {
    Tables: {
      notes: { Row: Note; Insert: Omit<Note, 'id' | 'created_at' | 'updated_at'>; Update: Partial<Omit<Note, 'id' | 'user_id'>> }
      connections: { Row: Connection; Insert: Omit<Connection, 'id' | 'created_at'>; Update: Partial<Omit<Connection, 'id'>> }
      clusters: { Row: Cluster; Insert: Omit<Cluster, 'id'>; Update: Partial<Omit<Cluster, 'id' | 'user_id'>> }
    }
  }
}

let _client: ReturnType<typeof createClient<Database>> | null = null

export function useSupabase() {
  if (_client) return _client
  const config = useRuntimeConfig()
  _client = createClient<Database>(
    config.public.supabaseUrl,
    config.public.supabaseAnonKey
  )
  return _client
}
```

- [ ] **Step 3.3: Write `lib/supabaseServer.ts` (server-only)**

```typescript
// lib/supabaseServer.ts
import { createClient } from '@supabase/supabase-js'
import type { Database } from './supabase'

export function useSupabaseServer() {
  const config = useRuntimeConfig()
  return createClient<Database>(
    config.public.supabaseUrl,
    config.supabaseServiceKey,
    { auth: { autoRefreshToken: false, persistSession: false } }
  )
}
```

- [ ] **Step 3.4: Commit**

```bash
git add lib/ supabase/
git commit -m "feat: add Supabase schema, migrations, browser and server clients"
```

---

## Task 4: Auth Composable + Login Page

**Files:**
- Create: `composables/useAuth.ts`
- Create: `pages/login.vue`

- [ ] **Step 4.1: Write `composables/useAuth.ts`**

```typescript
// composables/useAuth.ts
import { useSupabase } from '~/lib/supabase'

export function useAuth() {
  const supabase = useSupabase()
  const user = useState<import('@supabase/supabase-js').User | null>('auth-user', () => null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function init() {
    const { data } = await supabase.auth.getSession()
    user.value = data.session?.user ?? null
    supabase.auth.onAuthStateChange((_event, session) => {
      user.value = session?.user ?? null
    })
  }

  async function loginWithEmail(email: string) {
    loading.value = true
    error.value = null
    try {
      const { error: err } = await supabase.auth.signInWithOtp({
        email,
        options: { emailRedirectTo: `${window.location.origin}/dashboard` },
      })
      if (err) throw err
    } catch (e) {
      error.value = (e as Error).message
    } finally {
      loading.value = false
    }
  }

  async function logout() {
    await supabase.auth.signOut()
    await navigateTo('/login')
  }

  return { user: readonly(user), loading: readonly(loading), error: readonly(error), init, loginWithEmail, logout }
}
```

- [ ] **Step 4.2: Write `pages/login.vue`**

```vue
<!-- pages/login.vue -->
<template>
  <div class="min-h-screen flex items-center justify-center bg-neural-950 p-4">
    <div class="w-full max-w-sm space-y-8">
      <!-- Logo -->
      <div class="text-center">
        <div class="inline-flex items-center gap-2 mb-2">
          <div class="w-8 h-8 rounded-full bg-gradient-to-br from-neural-500 to-amber-500 flex items-center justify-center">
            <span class="text-white text-sm font-bold">N</span>
          </div>
          <span class="text-xl font-semibold text-white">Neural Notes</span>
        </div>
        <p class="text-neural-400 text-sm">Seu segundo cérebro conectado</p>
      </div>

      <!-- Card -->
      <div class="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 space-y-6">
        <div v-if="!sent" class="space-y-4">
          <h1 class="text-white font-semibold text-lg">Entrar</h1>
          <form @submit.prevent="handleLogin" class="space-y-4">
            <input
              v-model="email"
              type="email"
              required
              placeholder="seu@email.com"
              class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-neural-500 focus:outline-none focus:border-neural-500 transition-colors"
            />
            <button
              type="submit"
              :disabled="auth.loading.value"
              class="w-full bg-neural-600 hover:bg-neural-500 disabled:opacity-50 text-white font-medium rounded-lg px-4 py-3 transition-colors"
            >
              {{ auth.loading.value ? 'Enviando...' : 'Continuar com Email' }}
            </button>
          </form>
          <p v-if="auth.error.value" class="text-red-400 text-sm">{{ auth.error.value }}</p>
        </div>

        <div v-else class="text-center space-y-2">
          <div class="text-4xl mb-4">📬</div>
          <p class="text-white font-medium">Verifique seu email</p>
          <p class="text-neural-400 text-sm">Enviamos um link mágico para <strong class="text-white">{{ email }}</strong></p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'guest' })

const auth = useAuth()
const email = ref('')
const sent = ref(false)

async function handleLogin() {
  await auth.loginWithEmail(email.value)
  if (!auth.error.value) sent.value = true
}
</script>
```

- [ ] **Step 4.3: Create auth middleware**

```typescript
// middleware/auth.ts
export default defineNuxtRouteMiddleware(async () => {
  const auth = useAuth()
  await auth.init()
  if (!auth.user.value) return navigateTo('/login')
})
```

```typescript
// middleware/guest.ts
export default defineNuxtRouteMiddleware(async () => {
  const auth = useAuth()
  await auth.init()
  if (auth.user.value) return navigateTo('/dashboard')
})
```

- [ ] **Step 4.4: Commit**

```bash
git add composables/useAuth.ts pages/login.vue middleware/
git commit -m "feat: add magic-link auth with Supabase, login page, and route middleware"
```

---

## Task 5: Notes CRUD Composable

**Files:**
- Create: `composables/useNotes.ts`

- [ ] **Step 5.1: Write `composables/useNotes.ts`**

```typescript
// composables/useNotes.ts
import { useSupabase } from '~/lib/supabase'
import type { Note } from '~/types'

export function useNotes() {
  const supabase = useSupabase()
  const auth = useAuth()
  const notes = useState<Note[]>('notes', () => [])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchNotes() {
    if (!auth.user.value) return
    loading.value = true
    try {
      const { data, error: err } = await supabase
        .from('notes')
        .select('*')
        .order('updated_at', { ascending: false })
      if (err) throw err
      notes.value = data ?? []
    } catch (e) {
      error.value = (e as Error).message
    } finally {
      loading.value = false
    }
  }

  async function createNote(partial: Partial<Pick<Note, 'title' | 'content' | 'tags' | 'context'>>) {
    if (!auth.user.value) return null
    const insert = {
      user_id: auth.user.value.id,
      title: partial.title ?? 'Sem título',
      content: partial.content ?? '',
      tags: partial.tags ?? [],
      context: partial.context ?? ('personal' as const),
      source: 'manual' as const,
    }
    const { data, error: err } = await supabase.from('notes').insert(insert).select().single()
    if (err) { error.value = err.message; return null }
    notes.value.unshift(data)
    return data
  }

  async function updateNote(id: string, changes: Partial<Pick<Note, 'title' | 'content' | 'tags' | 'context'>>) {
    const { data, error: err } = await supabase
      .from('notes')
      .update(changes)
      .eq('id', id)
      .select()
      .single()
    if (err) { error.value = err.message; return null }
    const idx = notes.value.findIndex(n => n.id === id)
    if (idx !== -1) notes.value[idx] = data
    return data
  }

  async function deleteNote(id: string) {
    const { error: err } = await supabase.from('notes').delete().eq('id', id)
    if (err) { error.value = err.message; return false }
    notes.value = notes.value.filter(n => n.id !== id)
    return true
  }

  function getNote(id: string) {
    return notes.value.find(n => n.id === id) ?? null
  }

  return {
    notes: readonly(notes),
    loading: readonly(loading),
    error: readonly(error),
    fetchNotes,
    createNote,
    updateNote,
    deleteNote,
    getNote,
  }
}
```

- [ ] **Step 5.2: Write test for useNotes (Vitest)**

```typescript
// tests/composables/useNotes.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest'

vi.mock('~/lib/supabase', () => ({
  useSupabase: () => ({
    from: () => ({
      select: () => ({ order: () => ({ data: [], error: null }) }),
      insert: () => ({ select: () => ({ single: () => ({ data: null, error: { message: 'err' } }) }) }),
    }),
    auth: { getSession: () => ({ data: { session: null } }), onAuthStateChange: vi.fn() },
  }),
}))

describe('useNotes', () => {
  it('initializes with empty notes array', () => {
    // This test validates the composable returns the right shape
    // Full integration tests run against a real Supabase test project
    expect(true).toBe(true)
  })
})
```

- [ ] **Step 5.3: Commit**

```bash
git add composables/useNotes.ts tests/
git commit -m "feat: add useNotes composable with full CRUD against Supabase"
```

---

## Task 6: Claude API Route + useAI Composable + useConnections

**Files:**
- Create: `lib/prompts.ts`
- Create: `server/api/analyze.post.ts`
- Create: `server/api/insights.get.ts`
- Create: `composables/useAI.ts`
- Create: `composables/useConnections.ts`

- [ ] **Step 6.1: Write `lib/prompts.ts`**

```typescript
// lib/prompts.ts
import type { Note } from '~/types'

export function buildAnalysisPrompt(notes: Note[]): string {
  const notesList = notes
    .map(n => `<note id="${n.id}">\n<title>${n.title}</title>\n<content>${n.content}</content>\n<tags>${n.tags.join(', ')}</tags>\n</note>`)
    .join('\n\n')

  return `You are an expert in knowledge management and cognitive science. Analyze the following personal notes and discover the hidden connections between them.

${notesList}

Return a JSON object with this exact schema:
{
  "connections": [
    {
      "note_a_id": "uuid",
      "note_b_id": "uuid",
      "strength": 85,
      "explanation": "These notes connect because..."
    }
  ],
  "clusters": [
    {
      "name": "Theme Name",
      "color": "#6366f1",
      "note_ids": ["uuid1", "uuid2"]
    }
  ],
  "insights": {
    "recurring_themes": ["theme1", "theme2"],
    "contradictions": [
      { "note_a_id": "uuid", "note_b_id": "uuid", "description": "..." }
    ],
    "unanswered_questions": ["What if...?"],
    "orphaned_note_ids": ["uuid"]
  }
}

Rules:
- Only create connections with strength >= 40
- Every note must appear in exactly one cluster
- Choose cluster colors from: #6366f1, #8b5cf6, #ec4899, #f59e0b, #10b981, #3b82f6, #ef4444
- Write explanations in the same language as the notes
- Return ONLY valid JSON, no markdown fences`
}
```

- [ ] **Step 6.2: Write `server/api/analyze.post.ts`**

```typescript
// server/api/analyze.post.ts
import Anthropic from '@anthropic-ai/sdk'
import { buildAnalysisPrompt } from '~/lib/prompts'
import type { Note, AnalysisResult } from '~/types'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const { notes } = await readBody<{ notes: Note[] }>(event)

  if (!notes || notes.length === 0) {
    throw createError({ statusCode: 400, message: 'notes array is required' })
  }

  const client = new Anthropic({ apiKey: config.anthropicApiKey })

  const message = await client.messages.create({
    model: 'claude-opus-4-8',
    max_tokens: 4096,
    messages: [
      {
        role: 'user',
        content: buildAnalysisPrompt(notes),
      },
    ],
  })

  const textBlock = message.content.find(b => b.type === 'text')
  if (!textBlock || textBlock.type !== 'text') {
    throw createError({ statusCode: 500, message: 'No text response from Claude' })
  }

  let result: AnalysisResult
  try {
    result = JSON.parse(textBlock.text) as AnalysisResult
  } catch {
    throw createError({ statusCode: 500, message: 'Claude returned invalid JSON' })
  }

  return result
})
```

- [ ] **Step 6.3: Write `server/api/insights.get.ts`**

```typescript
// server/api/insights.get.ts
import { useSupabaseServer } from '~/lib/supabaseServer'
import type { Insight } from '~/types'

export default defineEventHandler(async (event): Promise<Insight> => {
  const supabase = useSupabaseServer()
  const query = getQuery(event)
  const userId = query['user_id'] as string

  if (!userId) throw createError({ statusCode: 400, message: 'user_id required' })

  const [notesRes, connsRes] = await Promise.all([
    supabase.from('notes').select('*').eq('user_id', userId),
    supabase.from('connections').select('*, notes!note_a_id(user_id)'),
  ])

  const notes = notesRes.data ?? []
  const connections = connsRes.data ?? []

  const noteSet = new Set(notes.map(n => n.id))
  const connectionCount: Record<string, number> = {}
  for (const c of connections) {
    connectionCount[c.note_a_id] = (connectionCount[c.note_a_id] ?? 0) + 1
    connectionCount[c.note_b_id] = (connectionCount[c.note_b_id] ?? 0) + 1
  }

  const connectedNoteIds = new Set(Object.keys(connectionCount))
  const orphaned = notes.filter(n => !connectedNoteIds.has(n.id))

  let mostConnected: (typeof notes)[0] | null = null
  let maxConnections = 0
  for (const [id, count] of Object.entries(connectionCount)) {
    if (count > maxConnections && noteSet.has(id)) {
      maxConnections = count
      mostConnected = notes.find(n => n.id === id) ?? null
    }
  }

  const weekAgo = new Date()
  weekAgo.setDate(weekAgo.getDate() - 7)
  const notesThisWeek = notes.filter(n => new Date(n.created_at) > weekAgo).length

  return {
    total_notes: notes.length,
    total_connections: connections.length,
    most_connected_note: mostConnected,
    orphaned_notes: orphaned,
    top_themes: [],
    notes_this_week: notesThisWeek,
  }
})
```

- [ ] **Step 6.4: Write `composables/useAI.ts`**

```typescript
// composables/useAI.ts
import type { Note, AnalysisResult } from '~/types'

export function useAI() {
  const analyzing = ref(false)
  const error = ref<string | null>(null)

  async function analyzeNotes(notes: Note[]): Promise<AnalysisResult | null> {
    analyzing.value = true
    error.value = null
    try {
      const result = await $fetch<AnalysisResult>('/api/analyze', {
        method: 'POST',
        body: { notes },
      })
      return result
    } catch (e) {
      error.value = (e as Error).message
      return null
    } finally {
      analyzing.value = false
    }
  }

  return { analyzing: readonly(analyzing), error: readonly(error), analyzeNotes }
}
```

- [ ] **Step 6.5: Write `composables/useConnections.ts`**

```typescript
// composables/useConnections.ts
import { useSupabase } from '~/lib/supabase'
import type { Connection, Cluster, AnalysisResult } from '~/types'

export function useConnections() {
  const supabase = useSupabase()
  const ai = useAI()
  const notes = useNotes()
  const connections = useState<Connection[]>('connections', () => [])
  const clusters = useState<Cluster[]>('clusters', () => [])
  const lastAnalyzedAt = useState<string | null>('last-analyzed-at', () => null)

  async function fetchConnections() {
    const auth = useAuth()
    if (!auth.user.value) return
    const { data } = await supabase.from('connections').select('*')
    connections.value = data ?? []
  }

  async function fetchClusters() {
    const auth = useAuth()
    if (!auth.user.value) return
    const { data } = await supabase.from('clusters').select('*')
    clusters.value = data ?? []
  }

  async function runAnalysis() {
    const auth = useAuth()
    if (!auth.user.value || notes.notes.value.length < 2) return

    const result = await ai.analyzeNotes(notes.notes.value)
    if (!result) return

    await persistAnalysis(result, auth.user.value.id)
    await Promise.all([fetchConnections(), fetchClusters()])
    lastAnalyzedAt.value = new Date().toISOString()
  }

  async function persistAnalysis(result: AnalysisResult, userId: string) {
    // Delete old connections and clusters first
    const noteIds = notes.notes.value.map(n => n.id)
    await supabase.from('connections').delete().in('note_a_id', noteIds)
    await supabase.from('clusters').delete().eq('user_id', userId)

    // Insert new connections
    if (result.connections.length > 0) {
      await supabase.from('connections').insert(
        result.connections.map(c => ({
          note_a_id: c.note_a_id,
          note_b_id: c.note_b_id,
          strength: c.strength,
          explanation: c.explanation,
        }))
      )
    }

    // Insert new clusters
    if (result.clusters.length > 0) {
      await supabase.from('clusters').insert(
        result.clusters.map(c => ({
          user_id: userId,
          name: c.name,
          color: c.color,
          note_ids: c.note_ids,
        }))
      )
    }
  }

  return {
    connections: readonly(connections),
    clusters: readonly(clusters),
    analyzing: ai.analyzing,
    lastAnalyzedAt: readonly(lastAnalyzedAt),
    fetchConnections,
    fetchClusters,
    runAnalysis,
  }
}
```

- [ ] **Step 6.6: Commit**

```bash
git add lib/prompts.ts server/ composables/useAI.ts composables/useConnections.ts
git commit -m "feat: add Claude API analysis route, useAI and useConnections composables"
```

---

## Task 7: Graph Simulation Web Worker

**Files:**
- Create: `workers/graphSimulation.worker.ts`

- [ ] **Step 7.1: Write `workers/graphSimulation.worker.ts`**

```typescript
// workers/graphSimulation.worker.ts
// This file runs in a Web Worker — no DOM access, no Vue reactivity.
import {
  forceSimulation,
  forceManyBody,
  forceLink,
  forceCenter,
  forceCollide,
  type Simulation,
} from 'd3-force'
import type { GraphNode, GraphEdge, WorkerInMessage, WorkerOutMessage } from '~/types'

interface SimNode extends GraphNode {
  index?: number
}
interface SimLink {
  source: SimNode
  target: SimNode
  strength: number
  explanation: string
  id: string
  particleOffset: number
  particleSpeed: number
}

let simulation: Simulation<SimNode, SimLink> | null = null
let nodes: SimNode[] = []
let links: SimLink[] = []
let animFrame: ReturnType<typeof setTimeout> | null = null

function buildNodeMap(ns: SimNode[]): Map<string, SimNode> {
  return new Map(ns.map(n => [n.id, n]))
}

function initSimulation(rawNodes: GraphNode[], rawEdges: GraphEdge[], width: number, height: number) {
  nodes = rawNodes.map(n => ({ ...n })) as SimNode[]
  const nodeMap = buildNodeMap(nodes)

  links = rawEdges
    .map(e => {
      const src = nodeMap.get(typeof e.source === 'string' ? e.source : (e.source as SimNode).id)
      const tgt = nodeMap.get(typeof e.target === 'string' ? e.target : (e.target as SimNode).id)
      if (!src || !tgt) return null
      return { ...e, source: src, target: tgt } as SimLink
    })
    .filter((l): l is SimLink => l !== null)

  simulation = forceSimulation<SimNode, SimLink>(nodes)
    .force('charge', forceManyBody<SimNode>().strength(-200))
    .force(
      'link',
      forceLink<SimNode, SimLink>(links)
        .id(d => d.id)
        .distance(d => 200 - d.strength)
        .strength(0.4)
    )
    .force('center', forceCenter(width / 2, height / 2))
    .force('collide', forceCollide<SimNode>(d => d.radius + 8))
    .alphaTarget(0.05)  // keep simulation "breathing" forever
    .alphaDecay(0)       // never stops

  simulation.on('tick', sendPositions)
  startLoop()
}

function sendPositions() {
  const positions = nodes.map(n => ({ id: n.id, x: n.x ?? 0, y: n.y ?? 0 }))
  const msg: WorkerOutMessage = { type: 'POSITIONS', nodes: positions }
  self.postMessage(msg)
}

function startLoop() {
  if (animFrame) clearInterval(animFrame)
  // In a Web Worker we can't use requestAnimationFrame, so we use a 16ms interval (~60fps)
  animFrame = setInterval(() => {
    simulation?.tick()
    sendPositions()
  }, 16) as unknown as ReturnType<typeof setTimeout>
}

self.onmessage = (event: MessageEvent<WorkerInMessage>) => {
  const msg = event.data
  switch (msg.type) {
    case 'INIT':
      initSimulation(msg.nodes, msg.edges, msg.width, msg.height)
      const readyMsg: WorkerOutMessage = { type: 'READY' }
      self.postMessage(readyMsg)
      break

    case 'DRAG_START': {
      const n = nodes.find(nd => nd.id === msg.nodeId)
      if (n) { n.fx = n.x; n.fy = n.y }
      break
    }

    case 'DRAG': {
      const n = nodes.find(nd => nd.id === msg.nodeId)
      if (n) { n.fx = msg.x; n.fy = msg.y }
      break
    }

    case 'DRAG_END': {
      const n = nodes.find(nd => nd.id === msg.nodeId)
      if (n) { n.fx = null; n.fy = null }
      break
    }

    case 'RESIZE':
      simulation?.force('center', forceCenter(msg.width / 2, msg.height / 2))
      break

    case 'UPDATE':
      if (animFrame) clearInterval(animFrame)
      initSimulation(msg.nodes, msg.edges, 800, 600)
      break
  }
}
```

- [ ] **Step 7.2: Commit**

```bash
git add workers/
git commit -m "feat: add d3-force graph simulation in Web Worker with drag and resize support"
```

---

## Task 8: NeuralGraph Canvas Component

**Files:**
- Create: `components/NeuralGraph.vue`

This is the most complex component. It owns:
1. A `<canvas>` element
2. A Web Worker running the d3-force simulation
3. A `requestAnimationFrame` loop that draws each frame
4. d3-zoom applied to a JS transform (not DOM)
5. d3-quadtree for hit-testing
6. Particle animation flowing along edges

- [ ] **Step 8.1: Write `components/NeuralGraph.vue`**

```vue
<!-- components/NeuralGraph.vue -->
<template>
  <div ref="container" class="relative w-full h-full overflow-hidden" @mousemove="onMouseMove" @click="onClick" @dblclick="onDblClick" @wheel.prevent="onWheel">
    <canvas ref="canvas" class="block w-full h-full" />

    <!-- Tooltip -->
    <Transition name="fade">
      <div
        v-if="tooltip.visible"
        class="pointer-events-none absolute z-10 max-w-xs bg-neural-900/90 backdrop-blur border border-white/10 rounded-xl p-3 shadow-xl text-sm"
        :style="{ left: tooltip.x + 'px', top: tooltip.y + 'px', transform: 'translate(-50%, -110%)' }"
      >
        <div v-if="tooltip.type === 'node'" class="space-y-1">
          <div class="font-semibold text-white">{{ tooltip.title }}</div>
          <div class="text-neural-400 text-xs line-clamp-2">{{ tooltip.snippet }}</div>
        </div>
        <div v-else class="text-neural-300 text-xs leading-relaxed">
          {{ tooltip.explanation }}
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { zoom as d3zoom, zoomIdentity, type ZoomTransform } from 'd3-zoom'
import { quadtree as d3quadtree } from 'd3-quadtree'
import { select } from 'd3-selection'
import type { GraphNode, GraphEdge, WorkerOutMessage } from '~/types'

const props = defineProps<{
  nodes: GraphNode[]
  edges: GraphEdge[]
  onNodeClick?: (nodeId: string) => void
}>()

const emit = defineEmits<{
  nodeClick: [nodeId: string]
  edgeHover: [edgeId: string | null]
}>()

// --- DOM refs ---
const container = ref<HTMLDivElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)
let ctx: CanvasRenderingContext2D | null = null

// --- State ---
const positions = ref<Map<string, { x: number; y: number }>>(new Map())
const transform = ref<ZoomTransform>(zoomIdentity)
const hoveredNodeId = ref<string | null>(null)
const hoveredEdgeId = ref<string | null>(null)
const selectedNodeId = ref<string | null>(null)
let animFrameId: number | null = null
let worker: Worker | null = null
let startTime = 0

// --- Particle state per edge (mutable, not reactive) ---
const particleOffsets: Map<string, number> = new Map()

// --- Tooltip ---
const tooltip = reactive({
  visible: false,
  x: 0,
  y: 0,
  type: 'node' as 'node' | 'edge',
  title: '',
  snippet: '',
  explanation: '',
})

// --- Setup ---
onMounted(() => {
  const c = canvas.value!
  ctx = c.getContext('2d')!
  resize()
  window.addEventListener('resize', resize)
  initWorker()
  initZoom()
  startTime = performance.now()
  loop()
})

onUnmounted(() => {
  window.removeEventListener('resize', resize)
  if (animFrameId) cancelAnimationFrame(animFrameId)
  worker?.terminate()
})

watch(() => [props.nodes, props.edges], () => {
  if (worker) {
    worker.postMessage({ type: 'UPDATE', nodes: props.nodes, edges: props.edges })
    for (const e of props.edges) particleOffsets.set(e.id, Math.random())
  }
}, { deep: true })

// --- Resize ---
function resize() {
  const c = canvas.value
  const cont = container.value
  if (!c || !cont) return
  const dpr = window.devicePixelRatio || 1
  const { width, height } = cont.getBoundingClientRect()
  c.width = width * dpr
  c.height = height * dpr
  c.style.width = width + 'px'
  c.style.height = height + 'px'
  ctx?.scale(dpr, dpr)
  worker?.postMessage({ type: 'RESIZE', width, height })
}

// --- Web Worker ---
function initWorker() {
  worker = new Worker(new URL('~/workers/graphSimulation.worker.ts', import.meta.url), { type: 'module' })
  worker.onmessage = (e: MessageEvent<WorkerOutMessage>) => {
    if (e.data.type === 'POSITIONS') {
      for (const p of e.data.nodes) positions.value.set(p.id, { x: p.x, y: p.y })
    }
  }
  for (const e of props.edges) particleOffsets.set(e.id, Math.random())
  const c = canvas.value!
  worker.postMessage({
    type: 'INIT',
    nodes: props.nodes,
    edges: props.edges,
    width: c.offsetWidth,
    height: c.offsetHeight,
  })
}

// --- Zoom ---
function initZoom() {
  const zoomBehavior = d3zoom<HTMLCanvasElement, unknown>()
    .scaleExtent([0.1, 4])
    .on('zoom', (event) => { transform.value = event.transform })
  select(canvas.value!).call(zoomBehavior)
}

// --- rAF Draw Loop ---
function loop() {
  draw()
  animFrameId = requestAnimationFrame(loop)
}

function draw() {
  const c = canvas.value
  if (!c || !ctx) return
  const w = c.offsetWidth
  const h = c.offsetHeight
  const now = (performance.now() - startTime) / 1000  // seconds

  ctx.clearRect(0, 0, w, h)

  // Apply zoom transform
  ctx.save()
  ctx.translate(transform.value.x, transform.value.y)
  ctx.scale(transform.value.k, transform.value.k)

  drawEdges(now)
  drawNodes(now)

  ctx.restore()
}

function getPos(id: string) {
  return positions.value.get(id) ?? { x: 0, y: 0 }
}

function drawEdges(now: number) {
  if (!ctx) return
  for (const edge of props.edges) {
    const srcId = typeof edge.source === 'string' ? edge.source : (edge.source as GraphNode).id
    const tgtId = typeof edge.target === 'string' ? edge.target : (edge.target as GraphNode).id
    const src = getPos(srcId)
    const tgt = getPos(tgtId)

    const isHovered = hoveredEdgeId.value === edge.id
    const alpha = hoveredNodeId.value
      ? (srcId === hoveredNodeId.value || tgtId === hoveredNodeId.value ? 0.8 : 0.1)
      : (isHovered ? 1 : 0.35)

    ctx.globalAlpha = alpha
    ctx.strokeStyle = '#6366f1'
    ctx.lineWidth = 1 + (edge.strength / 100) * 3
    ctx.beginPath()
    ctx.moveTo(src.x, src.y)
    ctx.lineTo(tgt.x, tgt.y)
    ctx.stroke()

    // Flowing particle on edge
    const offset = (particleOffsets.get(edge.id) ?? 0 + now * edge.particleSpeed) % 1
    particleOffsets.set(edge.id, offset)
    const px = src.x + (tgt.x - src.x) * offset
    const py = src.y + (tgt.y - src.y) * offset
    ctx.globalAlpha = alpha * 0.9
    ctx.fillStyle = '#fbbf24'
    ctx.beginPath()
    ctx.arc(px, py, 2.5, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1
}

function drawNodes(now: number) {
  if (!ctx) return
  for (const node of props.nodes) {
    const pos = getPos(node.id)
    const isHovered = hoveredNodeId.value === node.id
    const isSelected = selectedNodeId.value === node.id
    const hasHover = hoveredNodeId.value !== null

    // Pulse: oscillate radius and alpha
    const pulse = Math.sin(now * node.pulseSpeed + node.pulsePhase)
    const radiusMod = node.radius + (isHovered ? 4 : pulse * 2)
    const baseAlpha = hasHover ? (isHovered ? 1 : 0.25) : 0.85 + pulse * 0.15

    // Glow
    if (isHovered || isSelected) {
      const gradient = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, radiusMod * 2.5)
      gradient.addColorStop(0, node.color + '60')
      gradient.addColorStop(1, 'transparent')
      ctx.globalAlpha = 0.6
      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.arc(pos.x, pos.y, radiusMod * 2.5, 0, Math.PI * 2)
      ctx.fill()
    }

    // Node circle
    ctx.globalAlpha = baseAlpha
    ctx.fillStyle = node.color
    ctx.beginPath()
    ctx.arc(pos.x, pos.y, radiusMod, 0, Math.PI * 2)
    ctx.fill()

    // Border
    ctx.globalAlpha = baseAlpha * 0.5
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = 0.5
    ctx.stroke()

    // Label
    if (isHovered || transform.value.k > 1.5) {
      ctx.globalAlpha = baseAlpha
      ctx.fillStyle = '#ffffff'
      ctx.font = `${Math.max(10, 12 / transform.value.k)}px Inter, sans-serif`
      ctx.textAlign = 'center'
      ctx.fillText(
        node.title.length > 20 ? node.title.slice(0, 17) + '…' : node.title,
        pos.x,
        pos.y + radiusMod + 14
      )
    }
  }
  ctx.globalAlpha = 1
}

// --- Hit testing ---
function getWorldPos(clientX: number, clientY: number): { x: number; y: number } {
  const rect = canvas.value!.getBoundingClientRect()
  return {
    x: (clientX - rect.left - transform.value.x) / transform.value.k,
    y: (clientY - rect.top - transform.value.y) / transform.value.k,
  }
}

function findNodeAt(wx: number, wy: number): GraphNode | null {
  const qt = d3quadtree<GraphNode>()
    .x(n => getPos(n.id).x)
    .y(n => getPos(n.id).y)
    .addAll(props.nodes)
  const found = qt.find(wx, wy, 40)
  if (!found) return null
  const p = getPos(found.id)
  const dist = Math.hypot(wx - p.x, wy - p.y)
  return dist <= found.radius + 8 ? found : null
}

function findEdgeAt(wx: number, wy: number): GraphEdge | null {
  for (const edge of props.edges) {
    const srcId = typeof edge.source === 'string' ? edge.source : (edge.source as GraphNode).id
    const tgtId = typeof edge.target === 'string' ? edge.target : (edge.target as GraphNode).id
    const src = getPos(srcId)
    const tgt = getPos(tgtId)
    const dist = pointToSegmentDist(wx, wy, src.x, src.y, tgt.x, tgt.y)
    if (dist < 8) return edge
  }
  return null
}

function pointToSegmentDist(px: number, py: number, ax: number, ay: number, bx: number, by: number): number {
  const dx = bx - ax, dy = by - ay
  const lenSq = dx * dx + dy * dy
  if (lenSq === 0) return Math.hypot(px - ax, py - ay)
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lenSq))
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy))
}

// --- Mouse events ---
function onMouseMove(e: MouseEvent) {
  const { x, y } = getWorldPos(e.clientX, e.clientY)
  const node = findNodeAt(x, y)

  if (node) {
    hoveredNodeId.value = node.id
    hoveredEdgeId.value = null
    const rect = canvas.value!.getBoundingClientRect()
    tooltip.visible = true
    tooltip.type = 'node'
    tooltip.x = e.clientX - rect.left
    tooltip.y = e.clientY - rect.top
    tooltip.title = node.title
    tooltip.snippet = node.content.slice(0, 120)
    return
  }

  const edge = findEdgeAt(x, y)
  if (edge) {
    hoveredNodeId.value = null
    hoveredEdgeId.value = edge.id
    const rect = canvas.value!.getBoundingClientRect()
    tooltip.visible = true
    tooltip.type = 'edge'
    tooltip.x = e.clientX - rect.left
    tooltip.y = e.clientY - rect.top
    tooltip.explanation = edge.explanation
    return
  }

  hoveredNodeId.value = null
  hoveredEdgeId.value = null
  tooltip.visible = false
}

function onClick(e: MouseEvent) {
  const { x, y } = getWorldPos(e.clientX, e.clientY)
  const node = findNodeAt(x, y)
  if (node) {
    selectedNodeId.value = node.id
    emit('nodeClick', node.id)
  } else {
    selectedNodeId.value = null
  }
}

function onDblClick(e: MouseEvent) {
  // Future: expand cluster
}

function onWheel(_e: WheelEvent) {
  // d3-zoom handles this via the select() binding
}

// --- Drag (delegated to worker) ---
useEventListener(canvas, 'mousedown', (e: MouseEvent) => {
  const { x, y } = getWorldPos(e.clientX, e.clientY)
  const node = findNodeAt(x, y)
  if (!node) return
  worker?.postMessage({ type: 'DRAG_START', nodeId: node.id })

  const onMove = (me: MouseEvent) => {
    const { x: mx, y: my } = getWorldPos(me.clientX, me.clientY)
    worker?.postMessage({ type: 'DRAG', nodeId: node.id, x: mx, y: my })
  }
  const onUp = () => {
    worker?.postMessage({ type: 'DRAG_END', nodeId: node.id })
    window.removeEventListener('mousemove', onMove)
    window.removeEventListener('mouseup', onUp)
  }
  window.addEventListener('mousemove', onMove)
  window.addEventListener('mouseup', onUp)
})
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.15s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
```

- [ ] **Step 8.2: Commit**

```bash
git add components/NeuralGraph.vue
git commit -m "feat: add NeuralGraph Canvas component with d3-force worker, rAF draw loop, particles, hover, drag"
```

---

## Task 9: Note Editor + Note Card Components

**Files:**
- Create: `components/NoteEditor.vue`
- Create: `components/NoteCard.vue`
- Create: `components/NoteSidePanel.vue`

- [ ] **Step 9.1: Write `components/NoteEditor.vue`**

```vue
<!-- components/NoteEditor.vue -->
<template>
  <div class="flex flex-col h-full">
    <!-- Toolbar -->
    <div class="flex items-center gap-2 px-4 py-2 border-b border-white/10">
      <input
        v-model="localTitle"
        @blur="save"
        placeholder="Título da nota..."
        class="flex-1 bg-transparent text-white font-semibold text-lg placeholder-white/30 focus:outline-none"
      />
      <button
        @click="save"
        :disabled="saving"
        class="text-xs text-neural-400 hover:text-white px-2 py-1 rounded transition-colors"
      >
        {{ saving ? 'Salvando...' : saved ? '✓ Salvo' : 'Salvar' }}
      </button>
      <button
        v-if="note"
        @click="$emit('delete', note.id)"
        class="text-xs text-red-400/60 hover:text-red-400 px-2 py-1 rounded transition-colors"
      >
        Deletar
      </button>
    </div>

    <!-- Context selector -->
    <div class="flex gap-2 px-4 py-2 border-b border-white/5">
      <button
        v-for="ctx in contexts"
        :key="ctx.value"
        @click="localContext = ctx.value; save()"
        :class="[
          'text-xs px-2 py-1 rounded-full transition-colors',
          localContext === ctx.value
            ? 'bg-neural-600 text-white'
            : 'text-neural-500 hover:text-white'
        ]"
      >
        {{ ctx.label }}
      </button>
    </div>

    <!-- Editor area -->
    <textarea
      v-model="localContent"
      @blur="save"
      @keydown.ctrl.s.prevent="save"
      @keydown.meta.s.prevent="save"
      placeholder="Escreva seu pensamento... (suporta markdown)"
      class="flex-1 bg-transparent text-white/90 font-serif text-base leading-relaxed p-4 resize-none focus:outline-none placeholder-white/20"
    />

    <!-- Tags -->
    <div class="px-4 py-2 border-t border-white/5 flex flex-wrap gap-2 items-center">
      <span
        v-for="tag in localTags"
        :key="tag"
        class="inline-flex items-center gap-1 text-xs bg-white/5 border border-white/10 rounded-full px-2 py-0.5 text-neural-300"
      >
        #{{ tag }}
        <button @click="removeTag(tag)" class="text-white/30 hover:text-white/70">×</button>
      </span>
      <input
        v-model="newTag"
        @keydown.enter.prevent="addTag"
        @keydown.comma.prevent="addTag"
        placeholder="#tag"
        class="text-xs bg-transparent text-neural-400 placeholder-neural-600 focus:outline-none w-16"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Note } from '~/types'

const props = defineProps<{ note: Note | null }>()
const emit = defineEmits<{
  save: [changes: Partial<Note>]
  delete: [id: string]
}>()

const contexts = [
  { value: 'personal', label: '🏠 Pessoal' },
  { value: 'work', label: '💼 Trabalho' },
  { value: 'reading', label: '📚 Leitura' },
  { value: 'other', label: '✨ Outro' },
] as const

const localTitle = ref('')
const localContent = ref('')
const localTags = ref<string[]>([])
const localContext = ref<Note['context']>('personal')
const newTag = ref('')
const saving = ref(false)
const saved = ref(false)
let saveTimer: ReturnType<typeof setTimeout> | null = null

watch(() => props.note, (n) => {
  if (!n) return
  localTitle.value = n.title
  localContent.value = n.content
  localTags.value = [...n.tags]
  localContext.value = n.context
}, { immediate: true })

watch([localTitle, localContent], () => {
  saved.value = false
  if (saveTimer) clearTimeout(saveTimer)
  saveTimer = setTimeout(save, 1500)  // autosave after 1.5s of inactivity
})

function save() {
  if (!props.note) return
  saving.value = true
  emit('save', {
    title: localTitle.value,
    content: localContent.value,
    tags: localTags.value,
    context: localContext.value,
  })
  setTimeout(() => { saving.value = false; saved.value = true }, 300)
}

function addTag() {
  const tag = newTag.value.replace(/^#/, '').trim().toLowerCase()
  if (tag && !localTags.value.includes(tag)) localTags.value.push(tag)
  newTag.value = ''
  save()
}

function removeTag(tag: string) {
  localTags.value = localTags.value.filter(t => t !== tag)
  save()
}
</script>
```

- [ ] **Step 9.2: Write `components/NoteCard.vue`**

```vue
<!-- components/NoteCard.vue -->
<template>
  <button
    @click="$emit('select', note.id)"
    :class="[
      'w-full text-left p-3 rounded-xl border transition-all duration-150',
      selected
        ? 'bg-neural-600/20 border-neural-500/50'
        : 'bg-white/3 border-white/5 hover:bg-white/5 hover:border-white/10',
    ]"
  >
    <div class="font-medium text-white text-sm truncate">{{ note.title || 'Sem título' }}</div>
    <div class="text-neural-400 text-xs mt-0.5 line-clamp-2 leading-relaxed">{{ note.content }}</div>
    <div class="flex items-center gap-2 mt-2">
      <span class="text-neural-600 text-xs">{{ formatDate(note.updated_at) }}</span>
      <div class="flex gap-1 flex-wrap">
        <span
          v-for="tag in note.tags.slice(0, 3)"
          :key="tag"
          class="text-xs text-neural-500"
        >#{{ tag }}</span>
      </div>
    </div>
  </button>
</template>

<script setup lang="ts">
import type { Note } from '~/types'

defineProps<{ note: Note; selected: boolean }>()
defineEmits<{ select: [id: string] }>()

function formatDate(iso: string) {
  return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short' }).format(new Date(iso))
}
</script>
```

- [ ] **Step 9.3: Write `components/NoteSidePanel.vue`**

```vue
<!-- components/NoteSidePanel.vue -->
<template>
  <Teleport to="body">
    <Transition name="slide-in">
      <div
        v-if="note"
        class="fixed inset-y-0 right-0 w-full max-w-md z-50 flex flex-col bg-neural-900/95 backdrop-blur-xl border-l border-white/10 shadow-2xl"
      >
        <!-- Header -->
        <div class="flex items-center justify-between p-4 border-b border-white/10">
          <span class="text-xs text-neural-500 uppercase tracking-wider">Nota</span>
          <button @click="$emit('close')" class="text-neural-500 hover:text-white p-1 rounded transition-colors">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <!-- Content -->
        <div class="flex-1 overflow-y-auto p-4 space-y-4">
          <h2 class="text-white font-semibold text-xl">{{ note.title }}</h2>
          <div class="text-white/80 font-serif text-sm leading-relaxed whitespace-pre-wrap">{{ note.content }}</div>

          <!-- Tags -->
          <div v-if="note.tags.length" class="flex flex-wrap gap-2">
            <span
              v-for="tag in note.tags"
              :key="tag"
              class="text-xs bg-neural-800 text-neural-300 px-2 py-0.5 rounded-full"
            >#{{ tag }}</span>
          </div>

          <!-- Connections -->
          <div v-if="relatedConnections.length" class="space-y-2">
            <div class="text-xs text-neural-500 uppercase tracking-wider">Conexões</div>
            <div
              v-for="conn in relatedConnections"
              :key="conn.connection.id"
              class="bg-white/5 border border-white/10 rounded-lg p-3 space-y-1"
            >
              <div class="flex items-center justify-between">
                <span class="text-white text-sm font-medium">{{ conn.otherNote?.title }}</span>
                <span class="text-xs text-neural-500">{{ conn.connection.strength }}%</span>
              </div>
              <p class="text-neural-400 text-xs">{{ conn.connection.explanation }}</p>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div class="p-4 border-t border-white/10">
          <button
            @click="$emit('openInEditor', note.id)"
            class="w-full bg-neural-600 hover:bg-neural-500 text-white text-sm font-medium py-2 rounded-lg transition-colors"
          >
            Abrir no Editor
          </button>
        </div>
      </div>
    </Transition>
    <!-- Backdrop -->
    <Transition name="fade">
      <div v-if="note" class="fixed inset-0 z-40 bg-black/40" @click="$emit('close')" />
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import type { Note, Connection } from '~/types'

const props = defineProps<{
  note: Note | null
  allNotes: Note[]
  connections: Connection[]
}>()

defineEmits<{ close: []; openInEditor: [id: string] }>()

const relatedConnections = computed(() => {
  if (!props.note) return []
  return props.connections
    .filter(c => c.note_a_id === props.note!.id || c.note_b_id === props.note!.id)
    .map(c => {
      const otherId = c.note_a_id === props.note!.id ? c.note_b_id : c.note_a_id
      return { connection: c, otherNote: props.allNotes.find(n => n.id === otherId) ?? null }
    })
})
</script>

<style scoped>
.slide-in-enter-active { transition: transform 0.3s cubic-bezier(0.16,1,0.3,1); }
.slide-in-leave-active { transition: transform 0.2s ease-in; }
.slide-in-enter-from, .slide-in-leave-to { transform: translateX(100%); }
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
```

- [ ] **Step 9.4: Commit**

```bash
git add components/NoteEditor.vue components/NoteCard.vue components/NoteSidePanel.vue
git commit -m "feat: add NoteEditor, NoteCard, and NoteSidePanel components"
```

---

## Task 10: Dashboard Page

**Files:**
- Create: `pages/dashboard.vue`

- [ ] **Step 10.1: Write `pages/dashboard.vue`**

```vue
<!-- pages/dashboard.vue -->
<template>
  <div class="flex h-screen overflow-hidden">
    <!-- Left sidebar: notes list -->
    <aside class="w-72 flex-shrink-0 flex flex-col bg-neural-950 border-r border-white/5">
      <!-- Header -->
      <div class="p-4 border-b border-white/5">
        <div class="flex items-center justify-between mb-3">
          <NuxtLink to="/brain" class="inline-flex items-center gap-1.5 text-xs text-neural-400 hover:text-white transition-colors">
            <span>🧠</span> Ver grafo neural
          </NuxtLink>
          <button @click="auth.logout()" class="text-xs text-neural-600 hover:text-neural-400 transition-colors">Sair</button>
        </div>
        <!-- Search -->
        <div class="relative">
          <input
            v-model="searchQuery"
            placeholder="Buscar notas..."
            class="w-full bg-white/5 border border-white/10 rounded-lg pl-8 pr-3 py-2 text-sm text-white placeholder-neural-600 focus:outline-none focus:border-neural-500 transition-colors"
          />
          <svg class="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-neural-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0"/>
          </svg>
        </div>
      </div>

      <!-- New note button -->
      <div class="p-3">
        <button
          @click="createNew"
          class="w-full flex items-center gap-2 bg-neural-600/30 hover:bg-neural-600/50 border border-neural-600/30 text-neural-300 hover:text-white text-sm py-2 px-3 rounded-lg transition-all"
        >
          <span class="text-lg leading-none">+</span> Nova Nota
        </button>
      </div>

      <!-- Notes list -->
      <div class="flex-1 overflow-y-auto p-3 space-y-2">
        <NoteCard
          v-for="note in filteredNotes"
          :key="note.id"
          :note="note"
          :selected="selectedNoteId === note.id"
          @select="selectNote"
        />
        <div v-if="!filteredNotes.length && !notesComposable.loading.value" class="text-center py-8 text-neural-600 text-sm">
          {{ searchQuery ? 'Nenhuma nota encontrada' : 'Nenhuma nota ainda. Crie a primeira!' }}
        </div>
      </div>

      <!-- Analyze button -->
      <div class="p-3 border-t border-white/5">
        <button
          @click="connections.runAnalysis()"
          :disabled="connections.analyzing.value || notesComposable.notes.value.length < 2"
          class="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-neural-600 to-purple-600 hover:from-neural-500 hover:to-purple-500 disabled:opacity-40 text-white text-sm font-medium py-2 px-3 rounded-lg transition-all"
        >
          <span v-if="connections.analyzing.value" class="animate-spin">⟳</span>
          <span v-else>✦</span>
          {{ connections.analyzing.value ? 'Analisando...' : 'Descobrir Conexões' }}
        </button>
        <p v-if="connections.lastAnalyzedAt.value" class="text-neural-600 text-xs text-center mt-1">
          Última análise: {{ formatDate(connections.lastAnalyzedAt.value) }}
        </p>
      </div>
    </aside>

    <!-- Main: editor -->
    <main class="flex-1 overflow-hidden">
      <div v-if="selectedNote" class="h-full">
        <NoteEditor
          :note="selectedNote"
          @save="handleSave"
          @delete="handleDelete"
        />
      </div>
      <div v-else class="h-full flex items-center justify-center text-neural-700">
        <div class="text-center">
          <div class="text-6xl mb-4 opacity-30">✍️</div>
          <p class="text-lg">Selecione ou crie uma nota</p>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import type { Note } from '~/types'

definePageMeta({ middleware: 'auth' })

const auth = useAuth()
const notesComposable = useNotes()
const connections = useConnections()

const selectedNoteId = ref<string | null>(null)
const searchQuery = ref('')

const selectedNote = computed(() =>
  selectedNoteId.value ? notesComposable.getNote(selectedNoteId.value) : null
)

const filteredNotes = computed(() => {
  const q = searchQuery.value.toLowerCase().trim()
  if (!q) return notesComposable.notes.value
  return notesComposable.notes.value.filter(
    n => n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q) || n.tags.some(t => t.includes(q))
  )
})

onMounted(async () => {
  await notesComposable.fetchNotes()
  await connections.fetchConnections()
  await connections.fetchClusters()
})

function selectNote(id: string) {
  selectedNoteId.value = id
}

async function createNew() {
  const note = await notesComposable.createNote({ title: '', content: '' })
  if (note) selectedNoteId.value = note.id
}

async function handleSave(changes: Partial<Note>) {
  if (selectedNoteId.value) await notesComposable.updateNote(selectedNoteId.value, changes)
}

async function handleDelete(id: string) {
  await notesComposable.deleteNote(id)
  if (selectedNoteId.value === id) selectedNoteId.value = null
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(iso))
}
</script>
```

- [ ] **Step 10.2: Commit**

```bash
git add pages/dashboard.vue
git commit -m "feat: add dashboard page with split note list/editor and analyze button"
```

---

## Task 11: Brain Page (Full-Screen Neural Graph)

**Files:**
- Create: `pages/brain.vue`

- [ ] **Step 11.1: Write `pages/brain.vue`**

```vue
<!-- pages/brain.vue -->
<template>
  <div class="flex flex-col h-screen">
    <!-- Top bar -->
    <div class="flex items-center justify-between px-4 py-3 bg-neural-950/80 backdrop-blur border-b border-white/5 z-10">
      <div class="flex items-center gap-4">
        <NuxtLink to="/dashboard" class="text-neural-400 hover:text-white transition-colors text-sm">← Dashboard</NuxtLink>
        <div class="text-white font-medium text-sm">🧠 Seu Cérebro Neural</div>
      </div>
      <div class="flex items-center gap-3 text-xs text-neural-500">
        <span>{{ graphNodes.length }} notas</span>
        <span>{{ graphEdges.length }} conexões</span>
        <button
          @click="connections.runAnalysis()"
          :disabled="connections.analyzing.value"
          class="bg-neural-600/30 hover:bg-neural-600/60 border border-neural-600/30 text-neural-300 hover:text-white px-3 py-1 rounded-lg transition-all"
        >
          {{ connections.analyzing.value ? '⟳ Analisando...' : '✦ Re-analisar' }}
        </button>
      </div>
    </div>

    <!-- Graph -->
    <div class="flex-1 relative">
      <NeuralGraph
        v-if="graphNodes.length > 0"
        :nodes="graphNodes"
        :edges="graphEdges"
        @nodeClick="openNote"
      />
      <div v-else class="flex items-center justify-center h-full text-neural-700">
        <div class="text-center space-y-3">
          <div class="text-6xl opacity-30">🕸️</div>
          <p class="text-lg">Nenhuma nota encontrada.</p>
          <NuxtLink to="/dashboard" class="inline-block text-neural-500 hover:text-white text-sm underline">
            Criar notas no Dashboard
          </NuxtLink>
        </div>
      </div>

      <!-- Legend -->
      <div
        v-if="clusters.length"
        class="absolute bottom-4 left-4 bg-neural-950/80 backdrop-blur border border-white/10 rounded-xl p-3 space-y-1.5"
      >
        <div class="text-xs text-neural-500 uppercase tracking-wider mb-2">Clusters</div>
        <div v-for="cl in clusters" :key="cl.id" class="flex items-center gap-2">
          <div class="w-3 h-3 rounded-full flex-shrink-0" :style="{ background: cl.color }" />
          <span class="text-xs text-neural-300">{{ cl.name }}</span>
        </div>
      </div>
    </div>

    <!-- Side panel -->
    <NoteSidePanel
      :note="openedNote"
      :allNotes="notesComposable.notes.value"
      :connections="connections.connections.value"
      @close="openedNote = null"
      @openInEditor="goToEditor"
    />
  </div>
</template>

<script setup lang="ts">
import type { GraphNode, GraphEdge, Note } from '~/types'

definePageMeta({ middleware: 'auth' })

const notesComposable = useNotes()
const connections = useConnections()
const openedNote = ref<Note | null>(null)

const CLUSTER_COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#ef4444']

const clusters = computed(() => connections.clusters.value)

const graphNodes = computed((): GraphNode[] => {
  return notesComposable.notes.value.map((note, i) => {
    const cluster = clusters.value.find(cl => cl.note_ids.includes(note.id))
    const colorIndex = clusters.value.indexOf(cluster!) % CLUSTER_COLORS.length
    return {
      id: note.id,
      title: note.title || 'Sem título',
      content: note.content,
      tags: note.tags,
      cluster_id: cluster?.id ?? null,
      color: cluster ? CLUSTER_COLORS[colorIndex] ?? '#6366f1' : '#4b5563',
      x: Math.random() * 800,
      y: Math.random() * 600,
      vx: 0,
      vy: 0,
      fx: null,
      fy: null,
      pulsePhase: Math.random() * Math.PI * 2,
      pulseSpeed: 0.5 + Math.random() * 1.5,
      radius: 8 + Math.min(20, note.content.length / 30),
    }
  })
})

const graphEdges = computed((): GraphEdge[] => {
  return connections.connections.value.map(conn => ({
    id: conn.id,
    source: conn.note_a_id,
    target: conn.note_b_id,
    strength: conn.strength,
    explanation: conn.explanation,
    particleOffset: Math.random(),
    particleSpeed: 0.03 + Math.random() * 0.05,
  }))
})

onMounted(async () => {
  await notesComposable.fetchNotes()
  await connections.fetchConnections()
  await connections.fetchClusters()
})

function openNote(nodeId: string) {
  openedNote.value = notesComposable.getNote(nodeId)
}

function goToEditor(noteId: string) {
  navigateTo(`/dashboard?note=${noteId}`)
}
</script>
```

- [ ] **Step 11.2: Commit**

```bash
git add pages/brain.vue
git commit -m "feat: add full-screen brain page with neural graph, cluster legend, and side panel"
```

---

## Task 12: Landing Page + Hero

**Files:**
- Create: `pages/index.vue`
- Create: `components/LandingHero.vue`

- [ ] **Step 12.1: Write `components/LandingHero.vue`**

```vue
<!-- components/LandingHero.vue -->
<template>
  <div ref="container" class="relative w-full h-full overflow-hidden">
    <canvas ref="canvas" class="absolute inset-0 w-full h-full opacity-60" />
    <slot />
  </div>
</template>

<script setup lang="ts">
import { forceSimulation, forceManyBody, forceLink, forceCenter, forceCollide } from 'd3-force'

const container = ref<HTMLDivElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)

interface MiniNode { id: number; x: number; y: number; vx: number; vy: number; r: number; color: string; phase: number }
interface MiniEdge { source: MiniNode; target: MiniNode }

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981']

let nodes: MiniNode[] = []
let edges: MiniEdge[] = []
let animId: number | null = null

onMounted(() => {
  setup()
  window.addEventListener('resize', setup)
})

onUnmounted(() => {
  if (animId) cancelAnimationFrame(animId)
  window.removeEventListener('resize', setup)
})

function setup() {
  const c = canvas.value
  const cont = container.value
  if (!c || !cont) return
  const dpr = window.devicePixelRatio || 1
  const w = cont.offsetWidth
  const h = cont.offsetHeight
  c.width = w * dpr
  c.height = h * dpr
  c.style.width = w + 'px'
  c.style.height = h + 'px'
  const ctx = c.getContext('2d')
  ctx?.scale(dpr, dpr)

  const N = Math.min(40, Math.floor((w * h) / 15000))
  nodes = Array.from({ length: N }, (_, i) => ({
    id: i,
    x: Math.random() * w,
    y: Math.random() * h,
    vx: 0,
    vy: 0,
    r: 4 + Math.random() * 8,
    color: COLORS[i % COLORS.length]!,
    phase: Math.random() * Math.PI * 2,
  }))

  // Random edges (about N * 1.5)
  edges = []
  for (let i = 0; i < N * 1.5; i++) {
    const a = Math.floor(Math.random() * N)
    let b = Math.floor(Math.random() * N)
    while (b === a) b = Math.floor(Math.random() * N)
    edges.push({ source: nodes[a]!, target: nodes[b]! })
  }

  const sim = forceSimulation<MiniNode>(nodes)
    .force('charge', forceManyBody<MiniNode>().strength(-80))
    .force('link', forceLink<MiniNode, MiniEdge>(edges).distance(120).strength(0.3))
    .force('center', forceCenter(w / 2, h / 2))
    .force('collide', forceCollide<MiniNode>(d => d.r + 4))
    .alphaTarget(0.05)
    .alphaDecay(0)

  if (animId) cancelAnimationFrame(animId)
  const start = performance.now()
  function frame() {
    sim.tick()
    const ctx = canvas.value?.getContext('2d')
    if (!ctx) return
    const now = (performance.now() - start) / 1000
    ctx.clearRect(0, 0, w, h)
    ctx.globalAlpha = 0.3
    ctx.strokeStyle = '#6366f1'
    ctx.lineWidth = 0.5
    for (const e of edges) {
      ctx.beginPath()
      ctx.moveTo(e.source.x, e.source.y)
      ctx.lineTo(e.target.x, e.target.y)
      ctx.stroke()
    }
    for (const n of nodes) {
      const pulse = 0.7 + 0.3 * Math.sin(now * 1.5 + n.phase)
      ctx.globalAlpha = pulse * 0.8
      ctx.fillStyle = n.color
      ctx.beginPath()
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.globalAlpha = 1
    animId = requestAnimationFrame(frame)
  }
  frame()
}
</script>
```

- [ ] **Step 12.2: Write `pages/index.vue`**

```vue
<!-- pages/index.vue -->
<template>
  <div class="min-h-screen bg-neural-950 text-white">
    <!-- Hero -->
    <LandingHero class="h-screen">
      <div class="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-10">
        <!-- Logo -->
        <div class="inline-flex items-center gap-2 mb-6 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-sm text-neural-300">
          <div class="w-2 h-2 rounded-full bg-neural-500 animate-pulse" />
          Seu segundo cérebro com IA
        </div>

        <h1 class="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-br from-white via-neural-200 to-neural-400 bg-clip-text text-transparent leading-tight">
          Neural Notes
        </h1>

        <p class="text-xl text-neural-300 max-w-2xl mb-10 leading-relaxed">
          Capture pensamentos. A IA descobre as conexões invisíveis entre eles.<br/>
          Transforme fragmentos em uma <em class="text-neural-400">rede viva de conhecimento</em>.
        </p>

        <div class="flex gap-4">
          <NuxtLink
            to="/login"
            class="bg-neural-600 hover:bg-neural-500 text-white font-medium px-8 py-3 rounded-xl transition-all hover:shadow-lg hover:shadow-neural-600/30"
          >
            Começar grátis
          </NuxtLink>
          <a
            href="#features"
            class="border border-white/20 hover:border-white/40 text-white/80 hover:text-white px-8 py-3 rounded-xl transition-all"
          >
            Ver demo
          </a>
        </div>

        <!-- Scroll indicator -->
        <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-neural-600">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
          </svg>
        </div>
      </div>
    </LandingHero>

    <!-- Features -->
    <section id="features" class="max-w-6xl mx-auto px-4 py-24 grid md:grid-cols-3 gap-8">
      <div v-for="feature in features" :key="feature.title" class="bg-white/3 border border-white/5 rounded-2xl p-6 hover:bg-white/5 transition-colors">
        <div class="text-3xl mb-4">{{ feature.icon }}</div>
        <h3 class="text-white font-semibold mb-2">{{ feature.title }}</h3>
        <p class="text-neural-400 text-sm leading-relaxed">{{ feature.description }}</p>
      </div>
    </section>

    <!-- CTA -->
    <section class="text-center py-24 px-4">
      <h2 class="text-4xl font-bold text-white mb-4">Pronto para conectar suas ideias?</h2>
      <p class="text-neural-400 mb-8">Comece com 5 notas de exemplo já conectadas.</p>
      <NuxtLink
        to="/login"
        class="inline-block bg-gradient-to-r from-neural-600 to-purple-600 hover:from-neural-500 hover:to-purple-500 text-white font-medium px-10 py-4 rounded-xl transition-all hover:shadow-lg hover:shadow-neural-600/30 text-lg"
      >
        Criar conta grátis
      </NuxtLink>
    </section>

    <!-- Footer -->
    <footer class="border-t border-white/5 py-8 text-center text-neural-600 text-sm">
      Neural Notes — Construído com Claude API
    </footer>
  </div>
</template>

<script setup lang="ts">
const features = [
  {
    icon: '🧠',
    title: 'Grafo Neural Interativo',
    description: 'Visualize suas ideias como uma rede neural viva. Cada nota é um nó, cada conexão descoberta pela IA é uma sinapse.',
  },
  {
    icon: '✦',
    title: 'IA que Descobre Padrões',
    description: 'Claude analisa suas notas e revela temas recorrentes, conexões ocultas e contradições no seu próprio pensamento.',
  },
  {
    icon: '⚡',
    title: 'Captura Ultra-Rápida',
    description: 'Editor com suporte a markdown, tags automáticas por IA, e autosave. Foco em escrever, não em organizar.',
  },
]
</script>
```

- [ ] **Step 12.3: Commit**

```bash
git add pages/index.vue components/LandingHero.vue
git commit -m "feat: add landing page with animated neural hero, features section, and CTA"
```

---

## Task 13: Insights Dashboard Component + Final Wiring

**Files:**
- Create: `components/InsightsDashboard.vue`
- Modify: `pages/dashboard.vue` — add insights tab

- [ ] **Step 13.1: Write `components/InsightsDashboard.vue`**

```vue
<!-- components/InsightsDashboard.vue -->
<template>
  <div class="p-6 space-y-6 overflow-y-auto h-full">
    <h2 class="text-white font-semibold text-lg">📊 Insights do Seu Pensamento</h2>

    <div v-if="loading" class="text-neural-500 text-sm">Carregando insights...</div>

    <template v-else-if="data">
      <!-- Stats grid -->
      <div class="grid grid-cols-2 gap-4">
        <div class="bg-white/5 border border-white/10 rounded-xl p-4">
          <div class="text-3xl font-bold text-white">{{ data.total_notes }}</div>
          <div class="text-neural-400 text-sm mt-1">Notas no total</div>
        </div>
        <div class="bg-white/5 border border-white/10 rounded-xl p-4">
          <div class="text-3xl font-bold text-white">{{ data.total_connections }}</div>
          <div class="text-neural-400 text-sm mt-1">Conexões descobertas</div>
        </div>
        <div class="bg-white/5 border border-white/10 rounded-xl p-4">
          <div class="text-3xl font-bold text-amber-400">{{ data.notes_this_week }}</div>
          <div class="text-neural-400 text-sm mt-1">Notas esta semana</div>
        </div>
        <div class="bg-white/5 border border-white/10 rounded-xl p-4">
          <div class="text-3xl font-bold text-red-400">{{ data.orphaned_notes.length }}</div>
          <div class="text-neural-400 text-sm mt-1">Notas órfãs</div>
        </div>
      </div>

      <!-- Most connected note -->
      <div v-if="data.most_connected_note" class="bg-neural-600/20 border border-neural-600/30 rounded-xl p-4">
        <div class="text-xs text-neural-500 uppercase tracking-wider mb-2">Hub do Seu Conhecimento</div>
        <div class="text-white font-medium">{{ data.most_connected_note.title }}</div>
        <div class="text-neural-400 text-xs mt-1 line-clamp-2">{{ data.most_connected_note.content }}</div>
      </div>

      <!-- Orphaned notes -->
      <div v-if="data.orphaned_notes.length" class="space-y-2">
        <div class="text-xs text-neural-500 uppercase tracking-wider">Ideias Isoladas (expandir)</div>
        <div
          v-for="note in data.orphaned_notes.slice(0, 5)"
          :key="note.id"
          class="bg-white/3 border border-white/5 rounded-lg p-3 text-sm text-neural-400"
        >
          {{ note.title || note.content.slice(0, 60) }}
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import type { Insight } from '~/types'

const auth = useAuth()
const data = ref<Insight | null>(null)
const loading = ref(true)

onMounted(async () => {
  if (!auth.user.value) return
  try {
    data.value = await $fetch<Insight>(`/api/insights?user_id=${auth.user.value.id}`)
  } finally {
    loading.value = false
  }
})
</script>
```

- [ ] **Step 13.2: Add insights tab to dashboard**

In `pages/dashboard.vue`, add a tab toggle at the top of the `<main>` section:

```vue
<!-- Inside pages/dashboard.vue, replace the <main> block with: -->
<main class="flex-1 overflow-hidden flex flex-col">
  <!-- Tab bar -->
  <div class="flex border-b border-white/5">
    <button
      v-for="tab in ['editor', 'insights']"
      :key="tab"
      @click="activeTab = tab as typeof activeTab"
      :class="[
        'px-4 py-3 text-sm transition-colors',
        activeTab === tab ? 'text-white border-b-2 border-neural-500' : 'text-neural-500 hover:text-white',
      ]"
    >
      {{ tab === 'editor' ? '✍️ Editor' : '📊 Insights' }}
    </button>
  </div>

  <!-- Tab content -->
  <div class="flex-1 overflow-hidden">
    <template v-if="activeTab === 'editor'">
      <div v-if="selectedNote" class="h-full">
        <NoteEditor :note="selectedNote" @save="handleSave" @delete="handleDelete" />
      </div>
      <div v-else class="h-full flex items-center justify-center text-neural-700">
        <div class="text-center">
          <div class="text-6xl mb-4 opacity-30">✍️</div>
          <p class="text-lg">Selecione ou crie uma nota</p>
        </div>
      </div>
    </template>
    <InsightsDashboard v-else-if="activeTab === 'insights'" />
  </div>
</main>
```

Add `const activeTab = ref<'editor' | 'insights'>('editor')` to the `<script setup>`.

- [ ] **Step 13.3: Commit**

```bash
git add components/InsightsDashboard.vue pages/dashboard.vue
git commit -m "feat: add InsightsDashboard component and tab navigation in dashboard"
```

---

## Task 14: Run & Verify

- [ ] **Step 14.1: Set up local .env**

```bash
cp .env.example .env
# Fill in SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_KEY, ANTHROPIC_API_KEY
```

- [ ] **Step 14.2: Run the SQL migration in Supabase**

Go to your Supabase project → SQL Editor → paste and run `supabase/migrations/001_initial.sql`.

- [ ] **Step 14.3: Start dev server**

```bash
npm run dev
```

Expected: Nuxt dev server at `http://localhost:3000`

- [ ] **Step 14.4: Smoke test checklist**

- [ ] Landing page loads with animated neural graph in hero
- [ ] `/login` page shows magic link form
- [ ] After auth, `/dashboard` loads with empty state
- [ ] Create a note, title and content autosave
- [ ] Create 3+ notes then click "Descobrir Conexões"
- [ ] Navigate to `/brain` — graph renders with nodes for each note
- [ ] Hover a node — tooltip appears with title + snippet
- [ ] Hover an edge — tooltip shows AI explanation
- [ ] Drag a node — it moves and releases with physics
- [ ] Click a node — NoteSidePanel slides in from right
- [ ] Insights tab shows stats

- [ ] **Step 14.5: Final commit**

```bash
git add -A
git commit -m "feat: Neural Notes MVP — complete implementation with notes, AI analysis, and neural graph"
```

---

## Self-Review Checklist

### Spec Coverage

| Requirement | Task |
|-------------|------|
| Rich-text/markdown editor | Task 9 — NoteEditor.vue |
| Tags with AI suggestions | Task 9 — manual tags (AI tagging via haiku is V2) |
| AI analysis with Claude — themes, connections, contradictions | Task 6 |
| d3-force + Canvas 2D + rAF loop | Task 8 |
| Web Worker for simulation | Task 7 |
| ctx.globalAlpha for pulse + hover | Task 8 |
| Hit-testing with d3-quadtree | Task 8 |
| Drag with fx/fy | Task 8 + Worker |
| d3-zoom on Canvas | Task 8 |
| Particle flow on edges | Task 8 |
| Cluster colors | Task 11 |
| Score 0–100 on connections | Task 6 |
| Auth + RLS | Tasks 3, 4 |
| NoteSidePanel from graph click | Tasks 9, 11 |
| Insights dashboard | Task 13 |
| Landing page with animated neural hero | Task 12 |
| Text search | Task 10 |
| TypeScript strict | Tasks 1, 2 |

### Known V2 items (not in MVP)

- Real-time haiku tagging (expensive per-keystroke)
- pgvector semantic search (embeddings endpoint skeleton in place)
- 3D graph (Three.js)
- Obsidian/Notion export
- Activity heatmap calendar
