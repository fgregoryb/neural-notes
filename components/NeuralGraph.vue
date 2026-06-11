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
        <div v-else class="text-neural-300 text-xs leading-relaxed">
          {{ tooltip.explanation }}
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { zoom as d3zoom, zoomIdentity, type ZoomTransform, type D3ZoomEvent } from 'd3-zoom'
import { quadtree as d3quadtree } from 'd3-quadtree'
import { select } from 'd3-selection'
import { pointToSegmentDist } from '~/lib/geometry'
import type { GraphNode, GraphEdge, WorkerInMessage, WorkerOutMessage } from '~/types'

const props = defineProps<{
  nodes: GraphNode[]
  edges: GraphEdge[]
}>()

const emit = defineEmits<{
  nodeClick: [nodeId: string]
}>()

// --- DOM refs ---
const container = ref<HTMLDivElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)
let ctx: CanvasRenderingContext2D | null = null

// --- State (positions map is non-reactive for perf — read every frame) ---
const positions = new Map<string, { x: number; y: number }>()
let transform: ZoomTransform = zoomIdentity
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

// --- Tooltip ---
const tooltip = reactive({
  visible: false,
  x: 0,
  y: 0,
  type: 'node' as 'node' | 'edge',
  title: '',
  snippet: '',
  explanation: '',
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
  const zoomBehavior = d3zoom<HTMLCanvasElement, unknown>()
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
  ctx.translate(transform.x, transform.y)
  ctx.scale(transform.k, transform.k)

  drawEdges()
  drawNodes(now)
}

function getPos(id: string): { x: number; y: number } {
  return positions.get(id) ?? { x: 0, y: 0 }
}

function drawEdges() {
  if (!ctx) return
  for (const edge of props.edges) {
    const src = getPos(edge.source)
    const tgt = getPos(edge.target)

    const isHovered = hoveredEdgeId.value === edge.id
    const alpha = hoveredNodeId.value
      ? (edge.source === hoveredNodeId.value || edge.target === hoveredNodeId.value ? 0.8 : 0.08)
      : (isHovered ? 1 : 0.35)

    ctx.globalAlpha = alpha
    ctx.strokeStyle = '#6366f1'
    ctx.lineWidth = 1 + (edge.strength / 100) * 3
    ctx.beginPath()
    ctx.moveTo(src.x, src.y)
    ctx.lineTo(tgt.x, tgt.y)
    ctx.stroke()

    // Flowing particle along the edge
    const prev = particleOffsets.get(edge.id) ?? 0
    const offset = (prev + edge.particleSpeed) % 1
    particleOffsets.set(edge.id, offset)
    const px = src.x + (tgt.x - src.x) * offset
    const py = src.y + (tgt.y - src.y) * offset
    // fade in/out at the ends of the journey
    const fade = Math.sin(offset * Math.PI)
    ctx.globalAlpha = alpha * fade
    ctx.fillStyle = '#fbbf24'
    ctx.beginPath()
    ctx.arc(px, py, 2.5, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1
}

function drawNodes(now: number) {
  if (!ctx) return
  for (const node of props.nodes) {
    const pos = getPos(node.id)
    const isHovered = hoveredNodeId.value === node.id
    const isSelected = selectedNodeId.value === node.id
    const hasHover = hoveredNodeId.value !== null

    // Pulse: async per node via phase + speed
    const pulse = Math.sin(now * node.pulseSpeed + node.pulsePhase)
    const radiusMod = node.radius + (isHovered ? 4 : pulse * 2)
    const baseAlpha = hasHover
      ? (isHovered ? 1 : neighborIds.value.has(node.id) ? 0.9 : 0.25)
      : 0.85 + pulse * 0.15

    if (isHovered || isSelected) {
      const gradient = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, radiusMod * 2.5)
      gradient.addColorStop(0, node.color + '60')
      gradient.addColorStop(1, 'transparent')
      ctx.globalAlpha = 0.6
      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.arc(pos.x, pos.y, radiusMod * 2.5, 0, Math.PI * 2)
      ctx.fill()
    }

    ctx.globalAlpha = Math.max(0, Math.min(1, baseAlpha))
    ctx.fillStyle = node.color
    ctx.beginPath()
    ctx.arc(pos.x, pos.y, Math.max(1, radiusMod), 0, Math.PI * 2)
    ctx.fill()

    ctx.globalAlpha = Math.max(0, Math.min(1, baseAlpha * 0.5))
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = 0.5
    ctx.stroke()

    if (isHovered || transform.k > 1.5) {
      ctx.globalAlpha = Math.max(0, Math.min(1, baseAlpha))
      ctx.fillStyle = '#ffffff'
      ctx.font = `${Math.max(10, 12 / transform.k)}px Inter, sans-serif`
      ctx.textAlign = 'center'
      ctx.fillText(
        node.title.length > 20 ? node.title.slice(0, 17) + '…' : node.title,
        pos.x,
        pos.y + radiusMod + 14
      )
    }
  }
  ctx.globalAlpha = 1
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
  } else {
    selectedNodeId.value = null
  }
}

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
