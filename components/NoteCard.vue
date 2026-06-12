<template>
  <button class="note-card" :class="{ selected }" @click="$emit('select', note.id)">
    <div style="display: flex; align-items: center; gap: 8px;">
      <span class="dot" :style="{ background: dotColor }" />
      <span class="title">{{ note.title || 'Untitled thought' }}</span>
      <span class="date">{{ shortDate(note.updated_at) }}</span>
    </div>
    <div class="snippet">{{ note.content }}</div>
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

function shortDate(iso: string) {
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(new Date(iso))
}
</script>

<style scoped>
.note-card {
  display: block;
  width: 100%;
  text-align: left;
  padding: 10px 12px;
  border-radius: 11px;
  cursor: pointer;
  font-family: inherit;
  margin-top: 4px;
  background: transparent;
  border: 1px solid transparent;
  transition: background 0.15s, border-color 0.15s;
}
.note-card:hover { background: var(--hov); }
.note-card.selected { background: var(--hov); border-color: var(--border2); }
.dot { width: 7px; height: 7px; border-radius: 99px; flex-shrink: 0; }
.title {
  font-size: 13px;
  font-weight: 600;
  color: var(--text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
}
.date { font-size: 10.5px; color: var(--faint); flex-shrink: 0; }
.snippet {
  margin-top: 4px;
  font-size: 11.5px;
  color: var(--muted);
  line-height: 1.5;
  font-family: 'Lora', serif;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
