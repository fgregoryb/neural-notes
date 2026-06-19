# Neural Notes

Seu segundo cérebro com IA. Capture pensamentos soltos e deixe a IA (Claude) descobrir as conexões invisíveis entre eles, visualizadas como um grafo neural interativo.

## Screenshots

| Your Brain | Notes |
|---|---|
| ![Your Brain](docs/screenshots/brain.png) | ![Notes](docs/screenshots/notes.png) |

| Insights | Settings |
|---|---|
| ![Insights](docs/screenshots/insights.png) | ![Settings](docs/screenshots/settings.png) |

## Stack

- **Nuxt 3** (Vue 3, `<script setup>`, TypeScript strict)
- **Supabase** — Postgres, Auth (magic link), Row Level Security
- **Claude (Anthropic API)** — análise de conexões entre notas e relatórios semanais
- **Canvas + Web Worker** — simulação de força do grafo neural (clusters, breathing, partículas)
- **Tailwind CSS** + design system próprio (tokens em `app.vue`)
- **Vitest** — testes unitários

## Funcionalidades

- **Notes** — editor de notas com sugestão automática de tags via IA, filtro por cluster/tema
- **Your Brain** — grafo neural full-screen das notas e conexões descobertas pela IA, com busca e isolamento por cluster
- **Insights** — heatmap de atividade, evolução dos temas ao longo do tempo, tensões detectadas (notas que se contradizem) e relatório semanal gerado por IA
- **Settings** — perfil (nome, foto, e-mail), preferências (tema claro/escuro, idioma) e integração com sua própria chave da API do Claude

## Setup

### 1. Instalar dependências

```bash
npm install
```

### 2. Variáveis de ambiente

Copie `.env.example` para `.env` e preencha:

```bash
cp .env.example .env
```

| Variável | Descrição |
|---|---|
| `SUPABASE_URL` | URL do seu projeto Supabase |
| `SUPABASE_ANON_KEY` | Chave anônima (pública) do Supabase |
| `SUPABASE_SERVICE_KEY` | Chave de service role (usada só no servidor, nunca exposta ao client) |
| `ANTHROPIC_API_KEY` | Chave da API do Claude usada como fallback quando o usuário não configura a própria em Settings |

### 3. Rodar as migrations

No SQL Editor do seu projeto Supabase, execute em ordem os arquivos de `supabase/migrations/`:

1. `001_initial.sql` — tabelas `notes`, `connections`, `clusters`
2. `002_kind_and_seed.sql` — coluna `kind` em `connections` + ajustes de seed
3. `003_profiles.sql` — tabela `profiles` (nome, foto, idioma, chave do Claude)

### 4. Rodar em desenvolvimento

```bash
npm run dev
```

## Scripts

| Comando | Descrição |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run generate` | Build estático |
| `npm run preview` | Preview do build de produção |
| `npm test` | Roda a suíte de testes (Vitest) |

## Estrutura

```
components/    Componentes Vue (sidebar, editor, grafo neural, painéis)
composables/   Lógica compartilhada (auth, notas, conexões, perfil, tema)
pages/         Rotas (notes, brain, insights, settings, login)
server/api/    Endpoints (análise de conexões via Claude, insights, seed)
supabase/      Migrations SQL
lib/           Clientes Supabase, prompts de IA, seed data
types/         Tipos TypeScript compartilhados
```
