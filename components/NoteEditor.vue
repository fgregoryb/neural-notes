<template>
  <div class="editor">
    <!-- Meta header -->
    <div class="meta-bar">
      <div class="meta">{{ metaLine }}</div>
      <div style="display: flex; gap: 8px;">
        <button class="btn-ghost" @click="$emit('openInGraph', note?.id ?? '')">Open in graph</button>
        <button class="btn-danger" title="Delete note" @click="confirmDelete">Delete</button>
        <button class="btn-save" :disabled="saving" @click="save">{{ saving ? 'Saving…' : 'Save' }}</button>
      </div>
    </div>

    <!-- Body -->
    <div class="body-scroll">
      <div class="body-wrap">
        <input
          v-model="localTitle"
          @blur="save"
          placeholder="Untitled thought"
          class="title-input"
        />

        <!-- Tags + AI suggestions -->
        <div class="tag-row">
          <button
            v-for="tag in localTags"
            :key="tag"
            title="Remove tag"
            class="tag"
            @click="removeTag(tag)"
          >#{{ tag }} ×</button>
          <input
            v-model="newTag"
            @keydown.enter.prevent="addTag"
            placeholder="#tag"
            class="tag-input"
          />
          <template v-if="aiSuggestions.length">
            <span style="font-size: 10.5px; color: var(--faint); margin-left: 4px;">AI suggests:</span>
            <button
              v-for="t in aiSuggestions"
              :key="t"
              class="tag-sugg"
              @click="applySuggested(t)"
            >+ {{ t }}</button>
          </template>
        </div>

        <textarea
          v-model="localContent"
          @blur="save"
          @keydown.ctrl.s.prevent="save"
          @keydown.meta.s.prevent="save"
          placeholder="Capture the thought…"
          class="content-area"
        />

        <div class="footer">
          <span>auto-saved</span>
          <span>·</span>
          <button class="footer-link" @click="$emit('openInGraph', note?.id ?? '')">{{ connLabel }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Note } from '~/types'

const props = defineProps<{ note: Note | null }>()
const emit = defineEmits<{
  save: [id: string, changes: Partial<Note>]
  delete: [id: string]
  openInGraph: [id: string]
}>()

const localTitle = ref('')
const localContent = ref('')
const localTags = ref<string[]>([])
const localContext = ref<Note['context']>('personal')
const newTag = ref('')
const saving = ref(false)
const saved = ref(false)
let saveTimer: ReturnType<typeof setTimeout> | null = null

const connections = useConnections()

const aiSuggestions = computed<string[]>(() => {
  const id = props.note?.id
  if (!id) return []
  const all = connections.suggestedTags.value[id] ?? []
  return all.filter(t => !localTags.value.includes(t))
})

const clusterName = computed(() => {
  const id = props.note?.id
  if (!id) return ''
  return connections.clusters.value.find(c => c.note_ids.includes(id))?.name ?? ''
})

const sourceLabel = computed(() => {
  const s = props.note?.source
  return s === 'clip' ? 'web clip' : s ?? 'manual'
})

const metaLine = computed(() => {
  if (!props.note) return ''
  const parts = [] as string[]
  if (clusterName.value) parts.push(clusterName.value)
  parts.push(`created ${longDate(props.note.created_at)}`)
  parts.push(sourceLabel.value)
  return parts.join(' · ')
})

const connCount = computed(() => {
  const id = props.note?.id
  if (!id) return 0
  return connections.connections.value.filter(c => c.note_a_id === id || c.note_b_id === id).length
})

const connLabel = computed(() =>
  connCount.value === 0
    ? 'No connections yet — view in graph'
    : `${connCount.value} connection${connCount.value > 1 ? 's' : ''} — view in graph`,
)

function longDate(iso: string) {
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(new Date(iso))
}

// Track which note id is currently loaded so the watch below only resets local
// state when a *different* note arrives — not on every save round-trip.
let loadedNoteId: string | null = null
let isLoading = false

watch(() => props.note, (n) => {
  if (!n) {
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = null }
    loadedNoteId = null
    return
  }
  if (n.id === loadedNoteId) return
  flushPendingSave()
  loadedNoteId = n.id
  isLoading = true
  localTitle.value = n.title
  localContent.value = n.content
  localTags.value = [...n.tags]
  localContext.value = n.context
  nextTick(() => { isLoading = false })
}, { immediate: true })

watch([localTitle, localContent], () => {
  if (isLoading) return
  saved.value = false
  if (saveTimer) clearTimeout(saveTimer)
  saveTimer = setTimeout(save, 1500)
})

onBeforeUnmount(() => { flushPendingSave() })

function flushPendingSave() {
  if (!saveTimer) return
  clearTimeout(saveTimer)
  saveTimer = null
  save()
}

function save() {
  if (!loadedNoteId) return
  if (saveTimer) { clearTimeout(saveTimer); saveTimer = null }
  saving.value = true
  emit('save', loadedNoteId, {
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

function applySuggested(tag: string) {
  if (!localTags.value.includes(tag)) localTags.value.push(tag)
  save()
}

function confirmDelete() {
  if (!props.note) return
  if (window.confirm('Delete this note? This cannot be undone.')) {
    emit('delete', props.note.id)
  }
}
</script>

<style scoped>
.editor { display: flex; flex-direction: column; height: 100%; color: var(--text); }
.meta-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 28px;
  border-bottom: 1px solid var(--border);
}
.meta { font-size: 12px; color: var(--faint); }
.btn-ghost {
  padding: 8px 14px;
  border-radius: 9px;
  border: 1px solid var(--border2);
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  font-size: 12px;
  font-weight: 600;
  font-family: inherit;
}
.btn-save {
  padding: 8px 16px;
  border-radius: 9px;
  border: none;
  background: var(--accent-deep);
  color: #fff;
  cursor: pointer;
  font-size: 12px;
  font-weight: 650;
  font-family: inherit;
}
.btn-save:disabled { opacity: 0.6; }
.btn-danger {
  padding: 8px 14px;
  border-radius: 9px;
  border: 1px solid var(--border2);
  background: transparent;
  color: #fb7185;
  cursor: pointer;
  font-size: 12px;
  font-weight: 600;
  font-family: inherit;
}
.body-scroll { flex: 1; overflow-y: auto; }
.body-wrap { max-width: 720px; margin: 0 auto; padding: 36px 44px 60px; }
.title-input {
  font-size: 27px;
  font-weight: 650;
  letter-spacing: -0.02em;
  background: transparent;
  border: none;
  width: 100%;
  color: var(--text);
  padding: 0;
  font-family: inherit;
  outline: none;
}
.tag-row { display: flex; gap: 6px; margin-top: 14px; flex-wrap: wrap; align-items: center; }
.tag {
  font-size: 11px;
  padding: 4px 10px;
  border-radius: 99px;
  background: var(--hov);
  border: 1px solid var(--border2);
  color: var(--accent);
  cursor: pointer;
  font-family: inherit;
  font-weight: 550;
}
.tag-input {
  font-size: 11px;
  background: transparent;
  border: none;
  outline: none;
  color: var(--accent);
  width: 56px;
  font-family: inherit;
}
.tag-sugg {
  font-size: 11px;
  padding: 4px 10px;
  border-radius: 99px;
  background: transparent;
  border: 1px dashed var(--border2);
  color: var(--muted);
  cursor: pointer;
  font-family: inherit;
}
.content-area {
  font-family: 'Lora', serif;
  font-size: 16px;
  line-height: 1.8;
  background: transparent;
  border: none;
  resize: none;
  width: 100%;
  min-height: 340px;
  color: var(--text);
  margin-top: 22px;
  padding: 0;
  outline: none;
}
.footer {
  margin-top: 18px;
  padding-top: 14px;
  border-top: 1px solid var(--border);
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 11.5px;
  color: var(--faint);
}
.footer-link {
  border: none;
  background: transparent;
  padding: 0;
  color: var(--accent);
  cursor: pointer;
  font-size: 11.5px;
  font-family: inherit;
  font-weight: 600;
}
</style>
