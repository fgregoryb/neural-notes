<template>
  <div ref="container" class="relative w-full h-full overflow-hidden" @mousemove="onMouseMove" @click="onClick">
    <canvas ref="canvas" class="block w-full h-full" />

    <!-- Tooltip -->
    <Transition name="fade">
      <div
        v-if="tooltip.visible"
        class="pointer-events-none absolute z-10 max-w-xs bg-neural-900/90 backdrop-blur border border-white/10 rounded-xl p-3 shadow-xl text-sm"
        :style="{ left: tooltip.x + 'px', top: tooltip.y + 'px', transform: 'translate(-50%, -110%)' }"
      >
        <div v-if="tooltip.type === 'node'" class="space-y-1">
          <div class="font-semibold text-white">{{ tooltip.title }}</div>
          <div class="text-neural-400 text-xs line-clamp-2">{{ tooltip.snippet }}</div>
        </div>
        <div v-else class="space-y-1.5">
          <span v-if="tooltip.isTension" class="inline-block text-[10px] uppercase tracking-wide text-rose-400 border border-rose-400/40 rounded px-1.5 py-0.5">tensão</span>
          <div class="text-neural-300 text-xs leading-relaxed">{{ tooltip.explanation }}</div>
          <div class="text-neural-500 text-[11px]">força {{ tooltip.strength }}</div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { zoom as d3zoom, zoomIdentity, type ZoomTransform, type ZoomBehavior, type D3ZoomEvent } from 'd3-zoom'
import { quadtree as d3quadtree } from 'd3-quadtree'
import { select } from 'd3-selection'
import 'd3-transition'
import { pointToSegmentDist } from '~/lib/geometry'
import { glowSprite } from '~/lib/graphSprites'
import type { GraphNode, GraphEdge, WorkerInMessage, WorkerOutMessage } from '~/types'

const props = withDefaults(defineProps<{
  nodes: GraphNode[]
  edges: GraphEdge[]
  searchQuery?: string
  isolatedClusterId?: string | null
  flashEdgeIds?: string[]
}>(), {
  searchQuery: '',
  isolatedClusterId: null,
  flashEdgeIds: () => [],
})

const emit = defineEmits<{
  nodeClick: [nodeId: string]
  deselect: []
}>()

// --- DOM refs ---
const container = ref<HTMLDivElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)
let ctx: CanvasRenderingContext2D | null = null

// --- State (positions map is non-reactive for perf — read every frame) ---
const positions = new Map<string, { x: number; y: number }>()
let transform: ZoomTransform = zoomIdentity
let zoomBehavior: ZoomBehavior<HTMLCanvasElement, unknown> | null = null
const hoveredNodeId = ref<string | null>(null)
const hoveredEdgeId = ref<string | null>(null)
const selectedNodeId = ref<string | null>(null)
let animFrameId: number | null = null
let worker: Worker | null = null
let startTime = 0
let dragging = false
// Did the last drag actually move the node? If so, swallow the click that
// the browser fires after mouseup so it doesn't select/emit.
let dragMoved = false

// --- Particle progress per edge (non-reactive) ---
const particleOffsets = new Map<string, number>()

// Background dust (parallax). Initialized once on mount.
let dust: Array<{ x: number; y: number; r: number; phase: number }> = []

// Direct neighbors of the hovered node — they stay bright while the rest dim.
const neighborIds = computed<Set<string>>(() => {
  const ids = new Set<string>()
  const hovered = hoveredNodeId.value
  if (!hovered) return ids
  for (const edge of props.edges) {
    if (edge.source === hovered) ids.add(edge.target)
    else if (edge.target === hovered) ids.add(edge.source)
  }
  return ids
})

// Nodes matching the active search query (empty when no query).
const searchMatchIds = computed<Set<string>>(() => {
  const q = props.searchQuery.trim().toLowerCase()
  const ids = new Set<string>()
  if (!q) return ids
  for (const n of props.nodes) {
    if (n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q)) ids.add(n.id)
  }
  return ids
})

// Cluster lookup by node id, rebuilt when nodes change. Used for isolation dimming.
const nodeClusterById = computed<Map<string, string | null>>(() => {
  const m = new Map<string, string | null>()
  for (const n of props.nodes) m.set(n.id, n.cluster_id)
  return m
})

// --- Tooltip ---
const tooltip = reactive({
  visible: false,
  x: 0,
  y: 0,
  type: 'node' as 'node' | 'edge',
  title: '',
  snippet: '',
  explanation: '',
  strength: 0,
  isTension: false,
})

// Reactive proxies cannot be structured-cloned by postMessage; toRaw only
// unwraps the outermost proxy (array elements may still be proxies), so we
// JSON-deep-clone. Graph data is plain JSON-safe objects.
function cloneForWorker<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

function postToWorker(msg: WorkerInMessage) {
  worker?.postMessage(msg)
}

onMounted(() => {
  const c = canvas.value!
  ctx = c.getContext('2d')!
  resize()
  const cw = container.value!.offsetWidth
  const ch = container.value!.offsetHeight
  dust = Array.from({ length: 85 }, () => ({
    x: Math.random() * cw,
    y: Math.random() * ch,
    r: Math.random() * 1.4 + 0.3,
    phase: Math.random() * Math.PI * 2,
  }))
  window.addEventListener('resize', resize)
  initWorker()
  initZoom()
  startTime = performance.now()
  loop()
})

onUnmounted(() => {
  window.removeEventListener('resize', resize)
  if (animFrameId) cancelAnimationFrame(animFrameId)
  worker?.terminate()
})

watch(
  () => [props.nodes, props.edges],
  () => {
    if (!worker) return
    postToWorker({ type: 'UPDATE', nodes: cloneForWorker(props.nodes), edges: cloneForWorker(props.edges) })
    for (const e of props.edges) if (!particleOffsets.has(e.id)) particleOffsets.set(e.id, Math.random())
  },
  { deep: true }
)

function resize() {
  const c = canvas.value
  const cont = container.value
  if (!c || !cont || !ctx) return
  const dpr = window.devicePixelRatio || 1
  const { width, height } = cont.getBoundingClientRect()
  c.width = width * dpr
  c.height = height * dpr
  c.style.width = width + 'px'
  c.style.height = height + 'px'
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  postToWorker({ type: 'RESIZE', width, height })
}

function initWorker() {
  worker = new Worker(new URL('../workers/graphSimulation.worker.ts', import.meta.url), { type: 'module' })
  worker.onmessage = (e: MessageEvent<WorkerOutMessage>) => {
    if (e.data.type === 'POSITIONS') {
      for (const p of e.data.nodes) positions.set(p.id, { x: p.x, y: p.y })
    }
  }
  for (const e of props.edges) particleOffsets.set(e.id, Math.random())
  const cont = container.value!
  postToWorker({
    type: 'INIT',
    nodes: cloneForWorker(props.nodes),
    edges: cloneForWorker(props.edges),
    width: cont.offsetWidth,
    height: cont.offsetHeight,
  })
}

function initZoom() {
  zoomBehavior = d3zoom<HTMLCanvasElement, unknown>()
    .scaleExtent([0.1, 4])
    .filter((event: Event) => {
      if (dragging) return false
      if (event.type === 'mousedown' && event instanceof MouseEvent) return !findNodeAtClient(event)
      return true
    })
    .on('zoom', (event: D3ZoomEvent<HTMLCanvasElement, unknown>) => {
      transform = event.transform
    })
  select<HTMLCanvasElement, unknown>(canvas.value!).call(zoomBehavior)
}

function animateTo(t: ZoomTransform) {
  if (!zoomBehavior || !canvas.value) return
  select<HTMLCanvasElement, unknown>(canvas.value).transition().duration(450).call(zoomBehavior.transform, t)
}

// helper used by zoom filter: is the mousedown on a node?
function findNodeAtClient(e: MouseEvent): GraphNode | null {
  const { x, y } = getWorldPos(e.clientX, e.clientY)
  return findNodeAt(x, y)
}

// --- rAF Draw Loop ---
function loop() {
  draw()
  animFrameId = requestAnimationFrame(loop)
}

function draw() {
  const c = canvas.value
  const cont = container.value
  if (!c || !ctx || !cont) return
  const w = cont.offsetWidth
  const h = cont.offsetHeight
  const now = (performance.now() - startTime) / 1000
  const dpr = window.devicePixelRatio || 1

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, w, h)

  // --- Screen-space layers (drawn before pan/zoom) ---
  // Vignette
  const vg = ctx.createRadialGradient(w / 2, h / 2, h * 0.2, w / 2, h / 2, h * 0.85)
  vg.addColorStop(0, 'rgba(0,0,0,0)')
  vg.addColorStop(1, 'rgba(0,0,0,0.35)')
  ctx.fillStyle = vg
  ctx.fillRect(0, 0, w, h)

  // Dust (parallax + twinkle)
  ctx.fillStyle = '#aab4ff'
  for (const d of dust) {
    const dx = (d.x + transform.x * 0.45) % w
    const dy = (d.y + transform.y * 0.45) % h
    ctx.globalAlpha = 0.10 + 0.12 * Math.sin(now * 1.5 + d.phase)
    ctx.beginPath()
    ctx.arc((dx + w) % w, (dy + h) % h, d.r, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1

  // --- World-space layers (drawn after pan/zoom) ---
  ctx.translate(transform.x, transform.y)
  ctx.scale(transform.k, transform.k)

  drawEdges(now)
  drawNodes(now)
}

function getPos(id: string): { x: number; y: number } {
  return positions.get(id) ?? { x: 0, y: 0 }
}

function drawEdges(now: number) {
  if (!ctx) return
  const c = ctx
  const isolated = props.isolatedClusterId
  const clusterOf = nodeClusterById.value
  const flashSet = props.flashEdgeIds

  // Sine-offset polyline for the "electric current" look on strong, zoomed-in links.
  function strokeCurrent(ax: number, ay: number, bx: number, by: number) {
    const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy) || 1
    const nx = -dy / len, ny = dx / len   // perpendicular
    const segs = Math.max(6, Math.floor(len / 14))
    c.beginPath()
    c.moveTo(ax, ay)
    for (let i = 1; i <= segs; i++) {
      const t = i / segs
      const wob = Math.sin(t * Math.PI * 3 + now * 4) * 2 * Math.sin(t * Math.PI) // 0 at both ends
      c.lineTo(ax + dx * t + nx * wob, ay + dy * t + ny * wob)
    }
    c.stroke()
  }

  for (const edge of props.edges) {
    const src = getPos(edge.source)
    const tgt = getPos(edge.target)

    const isHovered = hoveredEdgeId.value === edge.id
    let alpha = hoveredNodeId.value
      ? (edge.source === hoveredNodeId.value || edge.target === hoveredNodeId.value ? 0.8 : 0.08)
      : (isHovered ? 1 : 0.35)

    // Isolation dimming: only edges fully inside the isolated cluster stay bright.
    if (isolated) {
      const inCluster = clusterOf.get(edge.source) === isolated && clusterOf.get(edge.target) === isolated
      if (!inCluster) alpha *= 0.12
    }

    const isTension = edge.kind === 'tension'
    const isFlash = flashSet.includes(edge.id)

    c.globalAlpha = alpha
    if (isFlash) {
      c.strokeStyle = '#f5b04c'
      c.globalAlpha = Math.max(alpha, 0.9)
      c.setLineDash(isTension ? [4, 4] : [])
    } else if (isTension) {
      c.strokeStyle = '#fb7185'
      c.setLineDash([4, 4])
    } else {
      c.strokeStyle = '#6366f1'
      c.setLineDash([])
    }
    c.lineWidth = 0.6 + (edge.strength / 100) * 2.4

    if (edge.kind === 'link' && edge.strength >= 48 && transform.k > 1.1) {
      strokeCurrent(src.x, src.y, tgt.x, tgt.y)
    } else {
      c.beginPath()
      c.moveTo(src.x, src.y)
      c.lineTo(tgt.x, tgt.y)
      c.stroke()
    }
    c.setLineDash([])

    // Flowing particles along the straight segment.
    const count = Math.max(1, Math.round(edge.strength / 25))
    c.fillStyle = '#fbbf24'
    for (let k = 0; k < count; k++) {
      const t = ((now * edge.particleSpeed * 60) + edge.particleOffset + k / count) % 1
      const px = src.x + (tgt.x - src.x) * t
      const py = src.y + (tgt.y - src.y) * t
      c.globalAlpha = alpha * Math.sin(t * Math.PI)
      c.beginPath()
      c.arc(px, py, 2.2, 0, Math.PI * 2)
      c.fill()
    }
  }
  c.setLineDash([])
  c.globalAlpha = 1
}

function drawNodes(now: number) {
  if (!ctx) return
  const c = ctx
  const hasSearch = props.searchQuery.trim().length > 0
  const matches = searchMatchIds.value
  const isolated = props.isolatedClusterId

  for (const node of props.nodes) {
    const pos = getPos(node.id)
    const isHovered = hoveredNodeId.value === node.id
    const isSelected = selectedNodeId.value === node.id
    const hasHover = hoveredNodeId.value !== null

    // Pulse: async per node via phase + speed
    const pulse = Math.sin(now * node.pulseSpeed + node.pulsePhase)
    const r = node.radius + (isHovered ? 4 : pulse * 2)

    // --- Dim factor: combine hover-neighbor, search and isolation dimming ---
    let dim: number
    if (hasHover) {
      dim = isHovered ? 1 : neighborIds.value.has(node.id) ? 0.9 : 0.25
    } else {
      dim = 0.85 + pulse * 0.15
    }
    if (hasSearch) dim *= matches.has(node.id) ? 1 : 0.18
    if (isolated) dim *= node.cluster_id === isolated ? 1 : 0.18
    dim = Math.max(0, Math.min(1, dim))

    // Glow halo (cached sprite) under the body.
    const sprite = glowSprite(node.color, r)
    c.globalAlpha = dim * 0.55
    c.drawImage(sprite, pos.x - sprite.width / 2, pos.y - sprite.height / 2)

    // Extra bright halo when hovered/selected.
    if (isHovered || isSelected) {
      const gradient = c.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, r * 2.5)
      gradient.addColorStop(0, node.color + '60')
      gradient.addColorStop(1, 'transparent')
      c.globalAlpha = 0.6
      c.fillStyle = gradient
      c.beginPath()
      c.arc(pos.x, pos.y, r * 2.5, 0, Math.PI * 2)
      c.fill()
    }

    // Body
    c.globalAlpha = dim
    c.fillStyle = node.color
    c.beginPath()
    c.arc(pos.x, pos.y, Math.max(1, r), 0, Math.PI * 2)
    c.fill()

    // White core
    c.globalAlpha = dim
    c.fillStyle = '#ffffff'
    c.beginPath()
    c.arc(pos.x, pos.y, Math.max(0.5, r * 0.34), 0, Math.PI * 2)
    c.fill()

    // Label LOD: zoomed-in, hovered/selected, or a search match.
    if (transform.k > 1.4 || isHovered || isSelected || (hasSearch && matches.has(node.id))) {
      c.globalAlpha = dim
      c.fillStyle = '#ffffff'
      c.font = `${Math.max(10, 12 / transform.k)}px Inter, sans-serif`
      c.textAlign = 'center'
      c.fillText(
        node.title.length > 20 ? node.title.slice(0, 17) + '…' : node.title,
        pos.x,
        pos.y + r + 14
      )
    }
  }
  c.globalAlpha = 1
}

// --- Hit testing ---
function getWorldPos(clientX: number, clientY: number): { x: number; y: number } {
  const rect = canvas.value!.getBoundingClientRect()
  const [x, y] = transform.invert([clientX - rect.left, clientY - rect.top])
  return { x, y }
}

function findNodeAt(wx: number, wy: number): GraphNode | null {
  const qt = d3quadtree<GraphNode>()
    .x(n => getPos(n.id).x)
    .y(n => getPos(n.id).y)
    .addAll(props.nodes)
  const found = qt.find(wx, wy, 40)
  if (!found) return null
  const p = getPos(found.id)
  const dist = Math.hypot(wx - p.x, wy - p.y)
  return dist <= found.radius + 8 ? found : null
}

function findEdgeAt(wx: number, wy: number): GraphEdge | null {
  for (const edge of props.edges) {
    const src = getPos(edge.source)
    const tgt = getPos(edge.target)
    if (pointToSegmentDist(wx, wy, src.x, src.y, tgt.x, tgt.y) < 8) return edge
  }
  return null
}

// --- Mouse events ---
function onMouseMove(e: MouseEvent) {
  if (dragging) return
  const { x, y } = getWorldPos(e.clientX, e.clientY)
  const node = findNodeAt(x, y)
  const contRect = container.value!.getBoundingClientRect()

  if (node) {
    hoveredNodeId.value = node.id
    hoveredEdgeId.value = null
    tooltip.visible = true
    tooltip.type = 'node'
    tooltip.x = e.clientX - contRect.left
    tooltip.y = e.clientY - contRect.top
    tooltip.title = node.title
    tooltip.snippet = node.content.slice(0, 120)
    return
  }

  const edge = findEdgeAt(x, y)
  if (edge) {
    hoveredNodeId.value = null
    hoveredEdgeId.value = edge.id
    tooltip.visible = true
    tooltip.type = 'edge'
    tooltip.x = e.clientX - contRect.left
    tooltip.y = e.clientY - contRect.top
    tooltip.explanation = edge.explanation
    tooltip.strength = edge.strength
    tooltip.isTension = edge.kind === 'tension'
    return
  }

  hoveredNodeId.value = null
  hoveredEdgeId.value = null
  tooltip.visible = false
}

function onClick(e: MouseEvent) {
  if (dragging) return
  if (dragMoved) {
    // Click fired by the mouseup that ended a real drag — not a click.
    dragMoved = false
    return
  }
  const { x, y } = getWorldPos(e.clientX, e.clientY)
  const node = findNodeAt(x, y)
  if (node) {
    selectedNodeId.value = node.id
    emit('nodeClick', node.id)
    // Pan-to-center the clicked node
    const p = positions.get(node.id)
    if (p && container.value) {
      const w = container.value.offsetWidth
      const h = container.value.offsetHeight
      const k = transform.k
      animateTo(zoomIdentity.translate(w / 2 - p.x * k, h / 2 - p.y * k).scale(k))
    }
  } else {
    selectedNodeId.value = null
    emit('deselect')
  }
}

function onDblClick() {
  const pts = props.nodes.map(n => positions.get(n.id)).filter((p): p is { x: number; y: number } => !!p)
  if (!pts.length) return
  const xs = pts.map(p => p.x), ys = pts.map(p => p.y)
  const minX = Math.min(...xs), maxX = Math.max(...xs)
  const minY = Math.min(...ys), maxY = Math.max(...ys)
  const w = container.value!.offsetWidth, h = container.value!.offsetHeight
  const pad = 80
  const k = Math.min(4, Math.max(0.1, Math.min((w - pad) / (maxX - minX || 1), (h - pad) / (maxY - minY || 1))))
  const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2
  animateTo(zoomIdentity.translate(w / 2 - cx * k, h / 2 - cy * k).scale(k))
}

// --- Double-click: fit all nodes into view ---
useEventListener(canvas, 'dblclick', onDblClick)

// --- Node drag (delegated to worker via fx/fy) ---
useEventListener(canvas, 'mousedown', (e: MouseEvent) => {
  const node = findNodeAtClient(e)
  if (!node) return
  dragging = true
  dragMoved = false
  const startX = e.clientX
  const startY = e.clientY
  postToWorker({ type: 'DRAG_START', nodeId: node.id })

  const onMove = (me: MouseEvent) => {
    if (!dragMoved && Math.hypot(me.clientX - startX, me.clientY - startY) > 3) {
      dragMoved = true
    }
    const { x: mx, y: my } = getWorldPos(me.clientX, me.clientY)
    postToWorker({ type: 'DRAG', nodeId: node.id, x: mx, y: my })
  }
  const onUp = () => {
    dragging = false
    postToWorker({ type: 'DRAG_END', nodeId: node.id })
    window.removeEventListener('mousemove', onMove)
    window.removeEventListener('mouseup', onUp)
  }
  window.addEventListener('mousemove', onMove)
  window.addEventListener('mouseup', onUp)
})
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.15s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
