<template>
  <Teleport to="body">
    <Transition name="slide-in">
      <div
        v-if="note"
        class="fixed inset-y-0 right-0 w-full max-w-md z-50 flex flex-col bg-neural-900/95 backdrop-blur-xl border-l border-white/10 shadow-2xl"
      >
        <div class="flex items-center justify-between p-4 border-b border-white/10">
          <span class="text-xs text-neural-500 uppercase tracking-wider">Nota</span>
          <button @click="$emit('close')" aria-label="Fechar" class="text-neural-500 hover:text-white p-1 rounded transition-colors">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div class="flex-1 overflow-y-auto p-4 space-y-4">
          <h2 class="text-white font-semibold text-xl">{{ note.title }}</h2>
          <div class="text-white/80 font-serif text-sm leading-relaxed whitespace-pre-wrap">{{ note.content }}</div>

          <div v-if="note.tags.length" class="flex flex-wrap gap-2">
            <span
              v-for="tag in note.tags"
              :key="tag"
              class="text-xs bg-neural-800 text-neural-300 px-2 py-0.5 rounded-full"
            >#{{ tag }}</span>
          </div>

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
  // Capture in a local const so the narrowing survives into the callbacks
  // below (TS strict-safe alternative to repeated non-null assertions).
  const note = props.note
  if (!note) return []
  return props.connections
    .filter(c => c.note_a_id === note.id || c.note_b_id === note.id)
    .map(c => {
      const otherId = c.note_a_id === note.id ? c.note_b_id : c.note_a_id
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
