<template>
  <button
    @click="$emit('select', note.id)"
    :class="[
      'w-full text-left p-3 rounded-xl border transition-all duration-150',
      selected
        ? 'bg-neural-600/20 border-neural-500/50'
        : 'bg-white/5 border-white/5 hover:bg-white/5 hover:border-white/10',
    ]"
  >
    <div class="flex items-center gap-2">
      <span class="w-2 h-2 rounded-full flex-shrink-0" :style="{ background: dotColor }" />
      <div class="font-medium text-white text-sm truncate">{{ note.title || 'Sem título' }}</div>
    </div>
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

const props = defineProps<{ note: Note; selected: boolean }>()
defineEmits<{ select: [id: string] }>()

const connections = useConnections()

const dotColor = computed(() => {
  const cl = connections.clusters.value.find(c => c.note_ids.includes(props.note.id))
  return cl?.color ?? '#4b5563'
})

function formatDate(iso: string) {
  return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short' }).format(new Date(iso))
}
</script>
