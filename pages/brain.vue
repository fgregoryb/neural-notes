<template>
  <div class="brain-view">
    <!-- Graph (full bleed) -->
    <ClientOnly>
      <NeuralGraph
        v-if="graphNodes.length > 0"
        :nodes="graphNodes"
        :edges="graphEdges"
        :isolatedClusterId="isolatedClusterId"
        :flashEdgeIds="flashEdgeIds"
        :searchQuery="searchQuery"
        @nodeClick="openNote"
        @deselect="openedNote = null; isolatedClusterId = null"
      />
    </ClientOnly>

    <DiscoverOverlay :visible="discovering" :note-count="graphNodes.length" />

    <!-- Empty state -->
    <div v-if="graphNodes.length === 0" class="empty">
      <div style="text-align: center;">
        <div style="font-size: 48px; opacity: 0.3;">🕸️</div>
        <p style="font-size: 16px; margin: 12px 0 8px;">No notes yet.</p>
        <NuxtLink to="/dashboard" style="color: var(--accent); font-size: 13px; text-decoration: underline;">Create notes in the editor</NuxtLink>
      </div>
    </div>

    <!-- Top-left: title + stats -->
    <div class="topleft">
      <div style="font-size: 22px; font-weight: 650; letter-spacing: -0.02em;">Your Brain</div>
      <div style="margin-top: 5px; font-size: 12.5px; color: var(--muted);">{{ statsLine }}</div>
    </div>

    <!-- Top-right: search + discover -->
    <div class="topright">
      <input v-model="searchQuery" placeholder="Search your brain…" class="search" />
      <button class="discover" :disabled="connections.analyzing.value" @click="runDiscover()">
        <span class="blink-dot" />
        {{ connections.analyzing.value ? 'Analyzing…' : (connections.lastAnalyzedAt.value ? 'Re-analyze' : 'Discover Connections') }}
      </button>
    </div>

    <div v-if="connections.error.value" class="err">Analysis failed: {{ connections.error.value }}</div>

    <!-- Legend (bottom-left) -->
    <div v-if="clusters.length" class="legend">
      <button
        v-for="cl in clusters"
        :key="cl.id"
        class="pill"
        :style="{ borderColor: isolatedClusterId === cl.id ? cl.color : 'var(--border)' }"
        @click="isolatedClusterId = isolatedClusterId === cl.id ? null : cl.id"
      >
        <span class="pill-dot" :style="{ background: cl.color, boxShadow: `0 0 7px ${cl.color}` }" />
        <span style="font-weight: 560;" :style="{ color: isolatedClusterId === cl.id ? 'var(--text)' : 'var(--muted)' }">{{ cl.name }}</span>
        <span style="color: var(--faint);">{{ cl.note_ids.length }}</span>
      </button>
    </div>

    <!-- Bottom-right: hints -->
    <div class="hints">scroll to zoom · drag to pan · drag nodes · double-click to reset</div>

    <!-- Toast -->
    <Transition name="fade">
      <div v-if="toast" class="toast">
        <span class="toast-dot" />
        {{ toast }}
      </div>
    </Transition>

    <!-- Side panel -->
    <NoteSidePanel
      :note="openedNote"
      :allNotes="allNotesForPanel"
      :connections="connectionsForPanel"
      @close="openedNote = null"
      @openInEditor="goToEditor"
      @openNote="openNote"
    />
  </div>
</template>

<script setup lang="ts">
import type { GraphNode, GraphEdge, Note, Connection } from '~/types'

definePageMeta({ middleware: 'auth' })

const notesComposable = useNotes()
const connections = useConnections()
const openedNote = ref<Note | null>(null)
const isolatedClusterId = ref<string | null>(null)
const discovering = ref(false)
const flashEdgeIds = ref<string[]>([])
const toast = ref<string | null>(null)
const searchQuery = ref('')
let flashTimer: ReturnType<typeof setTimeout> | null = null
let toastTimer: ReturnType<typeof setTimeout> | null = null

function pairKey(a: string, b: string) { return a < b ? `${a}|${b}` : `${b}|${a}` }

function relativeTime(iso: string) {
  const diff = Date.now() - new Date(iso).getTime()
  const days = Math.floor(diff / 86_400_000)
  if (days <= 0) {
    const hours = Math.floor(diff / 3_600_000)
    if (hours <= 0) return 'just now'
    return `${hours} hour${hours > 1 ? 's' : ''} ago`
  }
  return `${days} day${days > 1 ? 's' : ''} ago`
}

const statsLine = computed(() => {
  let s = `${graphNodes.value.length} notes · ${graphEdges.value.length} connections · ${clusters.value.length} themes`
  if (connections.lastAnalyzedAt.value) s += ` · last analysis ${relativeTime(connections.lastAnalyzedAt.value)}`
  return s
})

async function runDiscover() {
  if (connections.analyzing.value) return
  const before = new Set(connections.connections.value.map(c => pairKey(c.note_a_id, c.note_b_id)))
  discovering.value = true
  try {
    await connections.runAnalysis()
  } finally {
    discovering.value = false
  }
  if (connections.error.value) return
  const after = connections.connections.value
  const newOnes = after.filter(c => !before.has(pairKey(c.note_a_id, c.note_b_id)))
  const tensionCount = newOnes.filter(c => c.kind === 'tension').length
  flashEdgeIds.value = newOnes.map(c => c.id)
  if (flashTimer) clearTimeout(flashTimer)
  flashTimer = setTimeout(() => { flashEdgeIds.value = [] }, 2500)
  const linkCount = newOnes.length - tensionCount
  toast.value = `${linkCount} new connection${linkCount === 1 ? '' : 's'} discovered` +
    (tensionCount ? ` · ${tensionCount} tension${tensionCount === 1 ? '' : 's'} detected` : '')
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { toast.value = null }, 4000)
}

const clusters = computed(() => connections.clusters.value)
const allNotesForPanel = computed(() => notesComposable.notes.value as Note[])
const connectionsForPanel = computed(() => connections.connections.value as Connection[])

const graphNodes = computed((): GraphNode[] => {
  return allNotesForPanel.value.map((note) => {
    const cluster = clusters.value.find(cl => cl.note_ids.includes(note.id))
    return {
      id: note.id,
      title: note.title || 'Untitled thought',
      content: note.content,
      tags: note.tags,
      cluster_id: cluster?.id ?? null,
      color: cluster?.color ?? '#4b5563',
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
  return connectionsForPanel.value.map(conn => ({
    id: conn.id,
    source: conn.note_a_id,
    target: conn.note_b_id,
    strength: conn.strength,
    explanation: conn.explanation,
    kind: conn.kind,
    particleOffset: Math.random(),
    particleSpeed: 0.003 + Math.random() * 0.005,
  }))
})

onMounted(async () => {
  await notesComposable.fetchNotes()
  await connections.fetchConnections()
  await connections.fetchClusters()
})

function openNote(nodeId: string) {
  openedNote.value = notesComposable.getNote(nodeId) as Note | null
}

function goToEditor(noteId: string) {
  navigateTo(`/dashboard?note=${noteId}`)
}

onUnmounted(() => {
  if (flashTimer) clearTimeout(flashTimer)
  if (toastTimer) clearTimeout(toastTimer)
})
</script>

<style scoped>
.brain-view {
  position: absolute;
  inset: 0;
  overflow: hidden;
  color: var(--text);
  background:
    radial-gradient(ellipse 55% 50% at 50% 46%, rgba(139,147,255,0.10) 0%, transparent 70%),
    radial-gradient(ellipse 85% 75% at 50% 50%, var(--bg2) 0%, var(--bg) 100%);
}
.empty { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: var(--faint); }
.topleft { position: absolute; top: 24px; left: 28px; pointer-events: none; z-index: 3; }
.topleft > div:first-child {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.03em;
}
.topright { position: absolute; top: 20px; right: 24px; display: flex; gap: 10px; align-items: center; z-index: 4; }
.search {
  width: 240px;
  padding: 10px 16px;
  border-radius: 14px;
  border: 1px solid var(--border2);
  background: var(--glass);
  backdrop-filter: blur(18px);
  font-size: 13.5px;
  font-family: 'Manrope', sans-serif;
  font-weight: 500;
  color: var(--text);
  outline: none;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  transition: border-color 0.15s, box-shadow 0.15s;
}
.search:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(99,102,241,0.12);
}
.discover {
  padding: 10px 20px;
  border-radius: 14px;
  border: none;
  cursor: pointer;
  font-size: 13.5px;
  font-weight: 700;
  font-family: 'Space Grotesk', sans-serif;
  letter-spacing: -0.01em;
  background: var(--amber);
  color: var(--amber-text);
  box-shadow: 0 6px 24px rgba(245, 176, 76, 0.38);
  display: flex;
  align-items: center;
  gap: 8px;
  transition: box-shadow 0.15s, transform 0.12s;
}
.discover:hover { box-shadow: 0 8px 28px rgba(245, 176, 76, 0.52); transform: translateY(-1px); }
.discover:disabled { opacity: 0.7; transform: none; }
.blink-dot { width: 6px; height: 6px; border-radius: 99px; background: currentColor; animation: nnBlink 2.2s ease-in-out infinite; }
.err {
  position: absolute; top: 66px; right: 24px; z-index: 4;
  font-size: 11.5px; color: #fb7185;
  background: var(--glass); border: 1px solid var(--border2); backdrop-filter: blur(10px);
  padding: 5px 10px; border-radius: 8px;
}
.legend {
  position: absolute; left: 24px; bottom: 20px;
  display: flex; gap: 7px; flex-wrap: wrap; max-width: 58%; z-index: 3;
}
.pill {
  display: flex; align-items: center; gap: 7px;
  padding: 6px 12px; border-radius: 14px 6px 14px 6px;
  font-size: 11.5px; cursor: pointer; font-family: inherit;
  backdrop-filter: blur(12px);
  background: var(--glass2);
  border: 1px solid var(--border);
  transition: border-radius 0.18s ease;
}
.pill-dot { width: 8px; height: 8px; border-radius: 99px; }
.hints {
  position: absolute; right: 24px; bottom: 20px; z-index: 3;
  font-size: 11px; color: var(--faint);
  background: var(--glass2); backdrop-filter: blur(10px);
  border: 1px solid var(--border); padding: 6px 12px; border-radius: 99px;
  pointer-events: none;
}
.toast {
  position: absolute; bottom: 26px; left: 50%; transform: translateX(-50%); z-index: 9;
  background: var(--glass); border: 1px solid var(--border2); backdrop-filter: blur(18px);
  padding: 11px 18px; border-radius: 99px;
  font-size: 13px; font-weight: 550; box-shadow: var(--shadow);
  display: flex; gap: 9px; align-items: center; white-space: nowrap;
}
.toast-dot { width: 7px; height: 7px; border-radius: 99px; background: var(--amber); flex-shrink: 0; }
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
