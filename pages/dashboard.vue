<template>
  <div class="notes-view">
    <!-- Left column -->
    <div class="list-col">
      <div class="list-head">
        <div style="font-size: 17px; font-weight: 650; letter-spacing: -0.015em;">
          Notes <span style="color: var(--faint); font-weight: 500; font-size: 12.5px; margin-left: 4px;">{{ notesComposable.notes.value.length }}</span>
        </div>
        <button class="new-btn" @click="createNew">+ New</button>
      </div>

      <div style="padding: 0 14px 10px;">
        <input v-model="searchQuery" placeholder="Filter notes…" class="filter-input" />
      </div>

      <div v-if="connections.clusters.value.length" class="chips">
        <button class="chip" :class="{ on: activeCluster === null }" @click="activeCluster = null">All</button>
        <button
          v-for="cl in connections.clusters.value"
          :key="cl.id"
          class="chip"
          :class="{ on: activeCluster === cl.id }"
          @click="activeCluster = activeCluster === cl.id ? null : cl.id"
        >{{ cl.name }}</button>
      </div>

      <div class="list-scroll">
        <NoteCard
          v-for="note in filteredNotes"
          :key="note.id"
          :note="note"
          :selected="selectedNoteId === note.id"
          @select="selectNote"
        />
        <div v-if="!filteredNotes.length && !notesComposable.loading.value" class="empty-list">
          {{ searchQuery ? 'No notes found' : 'No notes yet. Create your first!' }}
          <div v-if="!searchQuery && !notesComposable.notes.value.length">
            <button class="seed-btn" :disabled="seed.loading.value" @click="seed.loadDemo()">
              {{ seed.loading.value ? 'Loading…' : 'Load sample notes' }}
            </button>
          </div>
        </div>
      </div>

      <!-- Analyze CTA -->
      <div class="analyze-wrap">
        <button
          class="analyze-btn"
          :disabled="connections.analyzing.value || notesComposable.notes.value.length < 2"
          @click="connections.runAnalysis()"
        >
          <span>✦</span>
          {{ connections.analyzing.value ? 'Analyzing…' : 'Discover Connections' }}
        </button>
        <p v-if="connections.error.value" class="analyze-err">Analysis failed: {{ connections.error.value }}</p>
      </div>
    </div>

    <!-- Editor -->
    <div class="editor-col">
      <NoteEditor v-if="selectedNote" :note="selectedNote" @save="handleSave" @delete="handleDelete" @openInGraph="openInGraph" />
      <div v-else class="editor-empty">
        <div style="text-align: center;">
          <div style="font-size: 40px; opacity: 0.25; margin-bottom: 12px;">✍️</div>
          <p style="font-size: 15px; color: var(--faint);">Select or create a note</p>
        </div>
      </div>
    </div>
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
const activeCluster = ref<string | null>(null)

const selectedNote = computed(() =>
  selectedNoteId.value ? notesComposable.getNote(selectedNoteId.value) : null,
)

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
    n => n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q) || n.tags.some(t => t.includes(q)),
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
}

async function createNew() {
  const note = await notesComposable.createNote({ title: '', content: '' })
  if (note) selectedNoteId.value = note.id
}

async function handleSave(id: string, changes: Partial<Note>) {
  await notesComposable.updateNote(id, changes as Partial<Pick<Note, 'title' | 'content' | 'tags' | 'context'>>)
}

async function handleDelete(id: string) {
  await notesComposable.deleteNote(id)
  if (selectedNoteId.value === id) selectedNoteId.value = null
}

function openInGraph(id: string) {
  navigateTo(id ? `/brain?note=${id}` : '/brain')
}
</script>

<style scoped>
.notes-view { position: absolute; inset: 0; display: flex; color: var(--text); }
.list-col {
  width: 338px;
  flex-shrink: 0;
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  background: var(--bg2);
}
.list-head {
  padding: 20px 18px 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.new-btn {
  padding: 6px 12px;
  border-radius: 9px;
  border: 1px solid var(--border2);
  background: var(--hov);
  color: var(--accent);
  cursor: pointer;
  font-size: 12px;
  font-weight: 650;
  font-family: inherit;
}
.filter-input {
  width: 100%;
  padding: 8px 12px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--input);
  font-size: 12.5px;
  color: var(--text);
  font-family: inherit;
  outline: none;
}
.chips { display: flex; gap: 5px; padding: 0 14px 10px; overflow-x: auto; scrollbar-width: none; }
.chips::-webkit-scrollbar { display: none; }
.chip {
  flex-shrink: 0;
  padding: 4px 12px;
  border-radius: 13px 5px 13px 5px;
  font-size: 10.5px;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  background: transparent;
  color: var(--muted);
  border: 1px solid var(--border);
  white-space: nowrap;
  transition: border-radius 0.18s ease;
}
.chip.on { background: var(--accent-deep); color: #fff; border-color: transparent; border-radius: 5px 13px 5px 13px; }
.list-scroll { flex: 1; overflow-y: auto; padding: 2px 10px 18px; }
.empty-list { text-align: center; padding: 32px 12px; color: var(--faint); font-size: 12.5px; }
.seed-btn {
  margin-top: 12px;
  background: transparent;
  border: none;
  color: var(--accent);
  cursor: pointer;
  font-size: 12px;
  font-family: inherit;
}
.seed-btn:disabled { opacity: 0.5; }
.analyze-wrap { padding: 12px 14px; border-top: 1px solid var(--border); }
.analyze-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 9px 0;
  border-radius: 10px;
  border: none;
  background: var(--accent-deep);
  color: #fff;
  font-size: 12.5px;
  font-weight: 650;
  font-family: inherit;
  cursor: pointer;
}
.analyze-btn:disabled { opacity: 0.4; cursor: default; }
.analyze-err { color: #fb7185; font-size: 11px; text-align: center; margin: 6px 0 0; }
.editor-col { flex: 1; display: flex; flex-direction: column; min-width: 0; }
.editor-empty { flex: 1; display: flex; align-items: center; justify-content: center; }
</style>
