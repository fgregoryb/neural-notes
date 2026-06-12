<template>
  <div class="flex h-screen overflow-hidden">
    <!-- Left sidebar: notes list -->
    <aside class="w-72 flex-shrink-0 flex flex-col bg-neural-950 border-r border-white/5">
      <!-- Header -->
      <div class="p-4 border-b border-white/5">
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
        <!-- Cluster filter chips -->
        <div class="flex gap-1.5 overflow-x-auto pt-2 pb-1 -mx-1 px-1">
          <button @click="activeCluster = null"
            class="text-[11px] px-2 py-0.5 rounded-full whitespace-nowrap transition-colors flex-shrink-0"
            :class="activeCluster === null ? 'bg-neural-600 text-white' : 'text-neural-500 hover:text-white'">Todos</button>
          <button v-for="cl in connections.clusters.value" :key="cl.id" @click="activeCluster = cl.id"
            class="text-[11px] px-2 py-0.5 rounded-full whitespace-nowrap transition-colors flex items-center gap-1 flex-shrink-0"
            :class="activeCluster === cl.id ? 'bg-neural-600 text-white' : 'text-neural-500 hover:text-white'">
            <span class="w-1.5 h-1.5 rounded-full" :style="{ background: cl.color }" />{{ cl.name }}
          </button>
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
          <div v-if="!searchQuery && !notesComposable.notes.value.length">
            <button
              @click="seed.loadDemo()"
              :disabled="seed.loading.value"
              class="mt-3 text-xs text-accent hover:underline disabled:opacity-50"
            >
              {{ seed.loading.value ? 'Carregando…' : 'Carregar notas de exemplo' }}
            </button>
          </div>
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
        <p v-if="connections.error.value" class="text-red-400 text-xs text-center mt-1">
          Falha na análise: {{ connections.error.value }}
        </p>
        <p v-else-if="connections.lastAnalyzedAt.value" class="text-neural-600 text-xs text-center mt-1">
          Última análise: {{ formatDate(connections.lastAnalyzedAt.value) }}
        </p>
      </div>
    </aside>

    <!-- Main: tabs (editor / insights) -->
    <main class="flex-1 overflow-hidden flex flex-col">
      <!-- Tab bar -->
      <div class="flex border-b border-white/5">
        <button
          v-for="tab in (['editor', 'insights'] as const)"
          :key="tab"
          @click="activeTab = tab"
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
  </div>
</template>

<script setup lang="ts">
import type { Note } from '~/types'

definePageMeta({ middleware: 'auth' })

const notesComposable = useNotes()
const connections = useConnections()
const seed = useSeed()
const route = useRoute()

const selectedNoteId = ref<string | null>(null)
const searchQuery = ref('')
const activeTab = ref<'editor' | 'insights'>('editor')
const activeCluster = ref<string | null>(null)

const selectedNote = computed(() =>
  selectedNoteId.value ? notesComposable.getNote(selectedNoteId.value) : null
)

// notesComposable.notes is DeepReadonly — cast back to Note[] so the array
// satisfies NoteCard's `note: Note` prop in the template
const filteredNotes = computed<Note[]>(() => {
  let all = notesComposable.notes.value as Note[]
  if (activeCluster.value) {
    const cl = connections.clusters.value.find(c => c.id === activeCluster.value)
    const ids = new Set(cl?.note_ids ?? [])
    all = all.filter(n => ids.has(n.id))
  }
  const q = searchQuery.value.toLowerCase().trim()
  if (!q) return all
  return all.filter(
    n => n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q) || n.tags.some(t => t.includes(q))
  )
})

onMounted(async () => {
  await notesComposable.fetchNotes()
  await connections.fetchConnections()
  await connections.fetchClusters()
  if (typeof route.query.note === 'string' && notesComposable.getNote(route.query.note)) {
    selectedNoteId.value = route.query.note
  }
})

function selectNote(id: string) {
  selectedNoteId.value = id
  activeTab.value = 'editor'
}

async function createNew() {
  const note = await notesComposable.createNote({ title: '', content: '' })
  if (note) selectedNoteId.value = note.id
}

async function handleSave(id: string, changes: Partial<Note>) {
  // NoteEditor emits Partial<Note>, but it only ever includes the editable
  // fields, matching updateNote's Partial<Pick<...>> signature
  await notesComposable.updateNote(id, changes as Partial<Pick<Note, 'title' | 'content' | 'tags' | 'context'>>)
}

async function handleDelete(id: string) {
  await notesComposable.deleteNote(id)
  if (selectedNoteId.value === id) selectedNoteId.value = null
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(iso))
}
</script>
