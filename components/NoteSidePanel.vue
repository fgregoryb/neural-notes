<template>
  <Transition name="nn-slide">
    <div v-if="note" class="panel">
      <!-- Header -->
      <div style="display: flex; align-items: center; justify-content: space-between; padding: 16px 18px 0;">
        <div class="cluster-chip">
          <span style="width: 8px; height: 8px; border-radius: 99px;" :style="{ background: clusterColor }" />
          <span style="font-size: 11px; font-weight: 600; color: var(--muted);">{{ clusterName || 'Unclustered' }}</span>
        </div>
        <button class="close" aria-label="Close" @click="$emit('close')">×</button>
      </div>

      <!-- Body -->
      <div style="overflow-y: auto; padding: 14px 20px 18px; flex: 1;">
        <div style="font-size: 19px; font-weight: 650; letter-spacing: -0.015em; line-height: 1.3;">{{ note.title || 'Untitled thought' }}</div>
        <div style="margin-top: 7px; font-size: 11.5px; color: var(--faint);">{{ metaLine }}</div>
        <div style="margin-top: 13px; font-size: 14.5px; line-height: 1.75; color: var(--text); font-family: 'Lora', serif; white-space: pre-wrap;">{{ note.content }}</div>

        <div v-if="note.tags.length" style="display: flex; gap: 6px; margin-top: 14px; flex-wrap: wrap;">
          <span v-for="t in note.tags" :key="t" class="tag">#{{ t }}</span>
        </div>

        <div class="conn-head">Connections · {{ relatedConnections.length }}</div>

        <div v-if="!relatedConnections.length" class="no-conns">
          An orphan idea — no connections discovered yet. Expand the note or run an analysis.
        </div>

        <div v-for="conn in relatedConnections" :key="conn.connection.id" class="conn-row">
          <div style="display: flex; align-items: center; gap: 8px;">
            <button v-if="conn.otherNote" class="conn-title" @click="$emit('openNote', conn.otherNote.id)">
              {{ conn.otherNote.title || 'Untitled thought' }}
            </button>
            <span v-if="conn.connection.kind === 'tension'" class="tension-badge">tension</span>
          </div>
          <div style="display: flex; align-items: center; gap: 8px; margin-top: 7px;">
            <div class="bar-track">
              <div
                style="height: 100%; border-radius: 4px;"
                :style="{ width: conn.connection.strength + '%', background: conn.connection.kind === 'tension' ? '#fb7185' : clusterColor }"
              />
            </div>
            <span style="font-size: 10.5px; color: var(--faint); font-variant-numeric: tabular-nums;">{{ conn.connection.strength }}</span>
          </div>
          <div style="margin-top: 7px; font-size: 12px; color: var(--muted); line-height: 1.55;">{{ conn.connection.explanation }}</div>
        </div>
      </div>

      <!-- Footer -->
      <div style="padding: 12px 18px; border-top: 1px solid var(--border);">
        <button class="open-editor" @click="$emit('openInEditor', note.id)">Open in editor</button>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import type { Note, Connection } from '~/types'

const props = defineProps<{
  note: Note | null
  allNotes: Note[]
  connections: Connection[]
}>()

defineEmits<{ close: []; openInEditor: [id: string]; openNote: [id: string] }>()

const conns = useConnections()

const cluster = computed(() => {
  const id = props.note?.id
  if (!id) return null
  return conns.clusters.value.find(c => c.note_ids.includes(id)) ?? null
})
const clusterName = computed(() => cluster.value?.name ?? '')
const clusterColor = computed(() => cluster.value?.color ?? 'var(--accent)')

const metaLine = computed(() => {
  const n = props.note
  if (!n) return ''
  const src = n.source === 'clip' ? 'web clip' : n.source
  return `created ${new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(new Date(n.created_at))} · ${src}`
})

const relatedConnections = computed(() => {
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
.panel {
  position: absolute;
  top: 16px;
  right: 16px;
  bottom: 16px;
  width: 396px;
  z-index: 6;
  display: flex;
  flex-direction: column;
  background: var(--glass);
  border: 1px solid var(--border2);
  backdrop-filter: blur(24px);
  border-radius: 18px;
  box-shadow: var(--shadow);
  overflow: hidden;
  color: var(--text);
}
.cluster-chip {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 11px;
  border-radius: 99px;
  background: var(--hov);
  border: 1px solid var(--border);
}
.close {
  width: 28px;
  height: 28px;
  border-radius: 9px;
  border: 1px solid var(--border);
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  font-size: 14px;
  line-height: 1;
  font-family: inherit;
}
.tag { font-size: 11px; padding: 3px 9px; border-radius: 99px; background: var(--hov); border: 1px solid var(--border); color: var(--muted); }
.conn-head {
  margin-top: 20px;
  padding-top: 14px;
  border-top: 1px solid var(--border);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.09em;
  font-weight: 700;
  color: var(--faint);
}
.no-conns {
  margin-top: 10px;
  padding: 12px 14px;
  border-radius: 12px;
  background: var(--hov);
  border: 1px dashed var(--border2);
  font-size: 12.5px;
  color: var(--muted);
  line-height: 1.55;
}
.conn-row { padding: 13px 0; border-bottom: 1px solid var(--border); }
.conn-title {
  border: none;
  background: transparent;
  padding: 0;
  cursor: pointer;
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  color: var(--accent);
  text-align: left;
  line-height: 1.35;
}
.tension-badge {
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  padding: 2px 7px;
  border-radius: 99px;
  background: rgba(244, 63, 94, 0.14);
  color: #fb7185;
  flex-shrink: 0;
}
.bar-track { flex: 1; height: 4px; border-radius: 4px; background: var(--heat0); overflow: hidden; }
.open-editor {
  width: 100%;
  padding: 9px 0;
  border-radius: 10px;
  border: 1px solid var(--border2);
  background: var(--hov);
  color: var(--text);
  cursor: pointer;
  font-size: 12.5px;
  font-weight: 600;
  font-family: inherit;
}
.nn-slide-enter-active { animation: nnSlideIn 0.34s cubic-bezier(0.22, 1, 0.36, 1); }
.nn-slide-leave-active { transition: opacity 0.2s, transform 0.2s; }
.nn-slide-leave-to { opacity: 0; transform: translateX(44px); }
</style>
