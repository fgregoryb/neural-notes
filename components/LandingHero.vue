<template>
  <div ref="container" class="relative w-full h-full overflow-hidden">
    <canvas ref="canvas" class="absolute inset-0 w-full h-full opacity-60" />
    <slot />
  </div>
</template>

<script setup lang="ts">
import {
  forceSimulation,
  forceManyBody,
  forceLink,
  forceCenter,
  forceCollide,
  type Simulation,
  type SimulationLinkDatum,
} from 'd3-force'

const container = ref<HTMLDivElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)

// d3-force mutates x/y/vx/vy in place on every tick — that's by design.
// MiniNode declares them as required (we initialize them ourselves), which is
// assignable to SimulationNodeDatum's optional fields, so no casts are needed.
interface MiniNode {
  id: number
  x: number
  y: number
  vx: number
  vy: number
  r: number
  color: string
  phase: number
}

interface MiniEdge extends SimulationLinkDatum<MiniNode> {
  source: MiniNode
  target: MiniNode
}

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981']

let nodes: MiniNode[] = []
let edges: MiniEdge[] = []
let animId: number | null = null
let sim: Simulation<MiniNode, MiniEdge> | null = null

onMounted(() => {
  setup()
  window.addEventListener('resize', setup)
})

onUnmounted(() => {
  if (animId) cancelAnimationFrame(animId)
  sim?.stop()
  window.removeEventListener('resize', setup)
})

function setup() {
  const c = canvas.value
  const cont = container.value
  if (!c || !cont) return
  // stop any previous run (resize re-entry)
  if (animId) cancelAnimationFrame(animId)
  sim?.stop()

  const dpr = window.devicePixelRatio || 1
  const w = cont.offsetWidth
  const h = cont.offsetHeight
  c.width = w * dpr
  c.height = h * dpr
  c.style.width = w + 'px'
  c.style.height = h + 'px'
  const ctx = c.getContext('2d')
  if (!ctx) return
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

  const N = Math.min(40, Math.floor((w * h) / 15000)) || 12
  nodes = Array.from({ length: N }, (_, i) => ({
    id: i,
    x: Math.random() * w,
    y: Math.random() * h,
    vx: 0,
    vy: 0,
    r: 4 + Math.random() * 8,
    color: COLORS[i % COLORS.length]!,
    phase: Math.random() * Math.PI * 2,
  }))

  edges = []
  for (let i = 0; i < N * 1.5; i++) {
    const a = Math.floor(Math.random() * N)
    let b = Math.floor(Math.random() * N)
    while (b === a) b = Math.floor(Math.random() * N)
    edges.push({ source: nodes[a]!, target: nodes[b]! })
  }

  const simulation = forceSimulation<MiniNode>(nodes)
    .force('charge', forceManyBody<MiniNode>().strength(-80))
    .force('link', forceLink<MiniNode, MiniEdge>(edges).distance(120).strength(0.3))
    .force('center', forceCenter<MiniNode>(w / 2, h / 2))
    .force('collide', forceCollide<MiniNode>((d) => d.r + 4))
    .alphaTarget(0.05)
    .alphaDecay(0)
  simulation.stop() // drive ticks manually from the rAF loop
  sim = simulation

  const start = performance.now()
  function frame() {
    simulation.tick()
    const fctx = canvas.value?.getContext('2d')
    if (!fctx) return
    const now = (performance.now() - start) / 1000
    fctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    fctx.clearRect(0, 0, w, h)
    fctx.globalAlpha = 0.3
    fctx.strokeStyle = '#6366f1'
    fctx.lineWidth = 0.5
    for (const e of edges) {
      fctx.beginPath()
      fctx.moveTo(e.source.x, e.source.y)
      fctx.lineTo(e.target.x, e.target.y)
      fctx.stroke()
    }
    for (const n of nodes) {
      const pulse = 0.7 + 0.3 * Math.sin(now * 1.5 + n.phase)
      fctx.globalAlpha = pulse * 0.8
      fctx.fillStyle = n.color
      fctx.beginPath()
      fctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
      fctx.fill()
    }
    fctx.globalAlpha = 1
    animId = requestAnimationFrame(frame)
  }
  frame()
}
</script>
