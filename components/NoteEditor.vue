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
      class="flex-1 bg-transparent text-white/90 font-serif text-base leading-[1.8] p-4 resize-none focus:outline-none placeholder-white/20"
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
        placeholder="#tag"
        class="text-xs bg-transparent text-neural-400 placeholder-neural-600 focus:outline-none w-16"
      />
    </div>

    <!-- AI-suggested tags -->
    <div v-if="aiSuggestions.length" class="flex flex-wrap items-center gap-2 px-4 pb-2">
      <span class="text-[11px] text-neural-500">A IA sugere:</span>
      <button v-for="t in aiSuggestions" :key="t" @click="applySuggested(t)"
        class="text-xs text-neural-300 border border-dashed border-neural-500/50 rounded-full px-2 py-0.5 hover:bg-white/5 transition-colors">
        #{{ t }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Note } from '~/types'

const props = defineProps<{ note: Note | null }>()
const emit = defineEmits<{
  save: [id: string, changes: Partial<Note>]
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

const connections = useConnections()

const aiSuggestions = computed<string[]>(() => {
  const id = props.note?.id
  if (!id) return []
  const all = connections.suggestedTags.value[id] ?? []
  return all.filter(t => !localTags.value.includes(t))
})

// Track which note id is currently loaded so the watch below only resets
// local state when a *different* note arrives — not on every save round-trip
// (the note object identity changes after each update, which would otherwise
// clobber in-progress typing).
let loadedNoteId: string | null = null
// Set while local refs are being populated programmatically from props, so
// the autosave watch can skip scheduling a save for non-user edits.
let isLoading = false

watch(() => props.note, (n) => {
  if (!n) {
    // Note was deleted/deselected — discard any pending save rather than
    // firing an update against a note that may no longer exist
    if (saveTimer) {
      clearTimeout(saveTimer)
      saveTimer = null
    }
    loadedNoteId = null
    return
  }
  if (n.id === loadedNoteId) return
  // Don't lose edits typed in the previous note: flush any pending debounced
  // save (targeting the old note id) before loading the new note's values
  flushPendingSave()
  loadedNoteId = n.id
  isLoading = true
  localTitle.value = n.title
  localContent.value = n.content
  localTags.value = [...n.tags]
  localContext.value = n.context
  // The autosave watcher (pre-flush) runs before nextTick callbacks, so the
  // flag is still set when it fires for these programmatic assignments.
  nextTick(() => { isLoading = false })
}, { immediate: true })

watch([localTitle, localContent], () => {
  if (isLoading) return  // values were just loaded from props, not typed by the user
  saved.value = false
  if (saveTimer) clearTimeout(saveTimer)
  saveTimer = setTimeout(save, 1500)  // autosave after 1.5s of inactivity
})

onBeforeUnmount(() => {
  flushPendingSave()
})

function flushPendingSave() {
  if (!saveTimer) return
  clearTimeout(saveTimer)
  saveTimer = null
  save()
}

function save() {
  if (!loadedNoteId) return
  if (saveTimer) {
    clearTimeout(saveTimer)
    saveTimer = null
  }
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
</script>
