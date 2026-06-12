<template>
  <div class="relative h-screen">
    <!-- Graph (full bleed) -->
    <div class="w-full h-full relative">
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
      <Transition name="fade">
        <div v-if="toast" class="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 bg-neural-900/90 border border-amber-400/40 text-amber-300 text-sm px-4 py-2 rounded-full shadow-xl">
          ✦ {{ toast }}
        </div>
      </Transition>
      <div v-if="graphNodes.length === 0" class="flex items-center justify-center h-full text-neural-700">
        <div class="text-center space-y-3">
          <div class="text-6xl opacity-30">🕸️</div>
          <p class="text-lg">Nenhuma nota encontrada.</p>
          <NuxtLink to="/dashboard" class="inline-block text-neural-500 hover:text-white text-sm underline">
            Criar notas no Dashboard
          </NuxtLink>
        </div>
      </div>

      <!-- Top-left: title + stats -->
      <div class="absolute top-4 left-4 z-20 bg-neural-900/70 backdrop-blur border border-white/10 rounded-xl px-3 py-2">
        <div class="text-white font-semibold text-sm flex items-center gap-2">
          <NuxtLink to="/dashboard" class="text-neural-400 hover:text-white transition-colors">←</NuxtLink>
          Seu Cérebro
        </div>
        <div class="text-neural-500 text-xs mt-0.5">
          {{ graphNodes.length }} notas · {{ graphEdges.length }} conexões · {{ clusters.length }} temas<span v-if="connections.lastAnalyzedAt.value"> · última análise {{ formatDate(connections.lastAnalyzedAt.value) }}</span>
        </div>
      </div>

      <!-- Top-right: search + discover button -->
      <div class="absolute top-4 right-4 z-20 flex items-center gap-2">
        <input v-model="searchQuery" placeholder="Buscar no seu cérebro…"
          class="bg-neural-900/70 backdrop-blur border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white placeholder-neural-600 focus:outline-none focus:border-neural-500 w-48 transition-colors" />
        <button @click="runDiscover()" :disabled="connections.analyzing.value"
          class="flex items-center gap-2 bg-amber-500/90 hover:bg-amber-400 disabled:opacity-50 text-[#1a1206] text-xs font-semibold px-3 py-1.5 rounded-lg transition-all">
          <span class="relative flex h-2 w-2">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1a1206]/60"></span>
            <span class="relative inline-flex rounded-full h-2 w-2 bg-[#1a1206]"></span>
          </span>
          {{ connections.analyzing.value ? 'Analisando…' : 'Descobrir Conexões' }}
        </button>
      </div>

      <!-- Analysis error -->
      <div v-if="connections.error.value" class="absolute top-16 right-4 z-20 text-red-400 text-xs bg-neural-900/80 px-2 py-1 rounded">Falha na análise: {{ connections.error.value }}</div>

      <!-- Bottom-right: hints -->
      <div class="absolute bottom-4 right-4 z-20 text-neural-600 text-[11px] text-right leading-relaxed pointer-events-none">
        scroll: zoom · arraste: mover · arraste nós · 2 cliques: enquadrar
      </div>

      <!-- Legend (bottom-left) -->
      <div
        v-if="clusters.length"
        class="absolute bottom-4 left-4 bg-neural-950/80 backdrop-blur border border-white/10 rounded-xl p-3 space-y-1.5"
      >
        <div class="text-xs text-neural-500 uppercase tracking-wider mb-2">Clusters</div>
        <button
          v-for="cl in clusters"
          :key="cl.id"
          class="flex items-center gap-2 w-full text-left rounded-lg px-1.5 py-1 transition-all"
          :class="isolatedClusterId === cl.id ? 'ring-1 ring-white/30 bg-white/5' : 'hover:bg-white/5'"
          @click="isolatedClusterId = isolatedClusterId === cl.id ? null : cl.id"
        >
          <div class="w-3 h-3 rounded-full flex-shrink-0" :style="{ background: cl.color }" />
          <span class="text-xs text-neural-300 flex-1">{{ cl.name }}</span>
          <span class="text-[10px] text-neural-500">{{ cl.note_ids.length }}</span>
        </button>
      </div>
    </div>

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

function formatDate(iso: string) {
  return new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(iso))
}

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
  toast.value = `${linkCount} nova(s) conexão(ões) descoberta(s)` +
    (tensionCount ? ` · ${tensionCount} tensão(ões) detectada(s)` : '')
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { toast.value = null }, 4000)
}

const clusters = computed(() => connections.clusters.value)

// Casts: composables expose DeepReadonly arrays; components take mutable types
const allNotesForPanel = computed(() => notesComposable.notes.value as Note[])
const connectionsForPanel = computed(() => connections.connections.value as Connection[])

const graphNodes = computed((): GraphNode[] => {
  return allNotesForPanel.value.map((note) => {
    const cluster = clusters.value.find(cl => cl.note_ids.includes(note.id))
    return {
      id: note.id,
      title: note.title || 'Sem título',
      content: note.content,
      tags: note.tags,
      cluster_id: cluster?.id ?? null,
      // Use the cluster's stored color (assigned by the AI from the palette)
      // so nodes always match the legend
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
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
