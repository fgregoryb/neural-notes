// This file runs in a Web Worker — no DOM access, no Vue reactivity.
import {
  forceSimulation,
  forceManyBody,
  forceLink,
  forceX,
  forceY,
  forceCollide,
  type Simulation,
} from 'd3-force'
import type { GraphNode, GraphEdge, WorkerInMessage, WorkerOutMessage } from '~/types'

export interface SimNode extends GraphNode {
  index?: number
}

export interface SimLink {
  source: SimNode
  target: SimNode
  strength: number
  explanation: string
  id: string
  particleOffset: number
  particleSpeed: number
  kind: 'link' | 'tension'
  index?: number
}

let simulation: Simulation<SimNode, SimLink> | null = null
let nodes: SimNode[] = []
let links: SimLink[] = []
let intervalId: ReturnType<typeof setInterval> | null = null
// Last known viewport, so UPDATE can keep the current center force.
let lastWidth = 800
let lastHeight = 600

export function buildNodeMap(ns: SimNode[]): Map<string, SimNode> {
  return new Map(ns.map(n => [n.id, n]))
}

// Pure helper (exported for unit tests): resolves edge endpoint ids to node
// objects, dropping edges that reference unknown nodes.
export function resolveLinks(rawEdges: GraphEdge[], nodeMap: Map<string, SimNode>): SimLink[] {
  return rawEdges
    .map(e => {
      const src = nodeMap.get(e.source)
      const tgt = nodeMap.get(e.target)
      if (!src || !tgt) return null
      return { ...e, source: src, target: tgt } as SimLink
    })
    .filter((l): l is SimLink => l !== null)
}

// Pure helper (exported for unit tests): maps raw nodes to sim nodes,
// carrying over the current position/velocity (and pin, if any) of nodes
// that already exist so an UPDATE doesn't reset the whole layout.
export function mergeNodePositions(rawNodes: GraphNode[], prev: Map<string, SimNode>): SimNode[] {
  return rawNodes.map(n => {
    const old = prev.get(n.id)
    return old
      ? ({ ...n, x: old.x, y: old.y, vx: old.vx, vy: old.vy, fx: old.fx, fy: old.fy } as SimNode)
      : ({ ...n } as SimNode)
  })
}

// Pure helper (exported for unit tests): one anchor per distinct cluster_id,
// evenly spaced on a circle.
export function computeAnchors(
  ns: Array<{ cluster_id: string | null }>,
  w: number,
  h: number,
): Map<string, { x: number; y: number }> {
  const ids = [...new Set(ns.map(n => n.cluster_id).filter((c): c is string => !!c))]
  const anchors = new Map<string, { x: number; y: number }>()
  const r = Math.min(w, h) * 0.32
  ids.forEach((id, i) => {
    const a = (i / Math.max(1, ids.length)) * Math.PI * 2
    anchors.set(id, { x: w / 2 + Math.cos(a) * r, y: h / 2 + Math.sin(a) * r })
  })
  return anchors
}

function initSimulation(rawNodes: GraphNode[], rawEdges: GraphEdge[], width: number, height: number) {
  lastWidth = width
  lastHeight = height

  // With alphaDecay(0) the previous simulation's internal timer never
  // self-terminates — stop it before replacing the reference
  simulation?.stop()

  // Preserve positions of nodes that already exist (no-op on first INIT —
  // `nodes` is empty then), so UPDATE doesn't discard the current layout.
  const prev = buildNodeMap(nodes)
  nodes = mergeNodePositions(rawNodes, prev)
  const nodeMap = buildNodeMap(nodes)
  links = resolveLinks(rawEdges, nodeMap)

  const anchors = computeAnchors(nodes, width, height)

  simulation = forceSimulation<SimNode, SimLink>(nodes)
    .force('charge', forceManyBody<SimNode>().strength(-90))
    .force(
      'link',
      forceLink<SimNode, SimLink>(links)
        .id(d => d.id)
        .distance(d => 44 + (100 - d.strength) * 0.9)
        .strength(0.35),
    )
    .force('collide', forceCollide<SimNode>(d => d.radius + 4))
    .force('x', forceX<SimNode>(d => anchors.get(d.cluster_id ?? '')?.x ?? width / 2).strength(0.05))
    .force('y', forceY<SimNode>(d => anchors.get(d.cluster_id ?? '')?.y ?? height / 2).strength(0.05))
    .alphaTarget(0.02)
    .alphaDecay(0.02)

  // forceSimulation auto-starts an internal stepper; ticks are driven
  // manually from startLoop, so disable it to avoid double-speed stepping
  simulation.stop()

  startLoop()
}

function sendPositions() {
  const positions = nodes.map(n => ({ id: n.id, x: n.x ?? 0, y: n.y ?? 0 }))
  const msg: WorkerOutMessage = { type: 'POSITIONS', nodes: positions }
  self.postMessage(msg)
}

function startLoop() {
  if (intervalId) clearInterval(intervalId)
  // No requestAnimationFrame in a worker — 16ms interval ≈ 60fps
  intervalId = setInterval(() => {
    simulation?.tick()

    // Per-node sinusoidal drift — shimmer without disrupting layout.
    // Skip pinned (dragged) nodes so they track the pointer exactly.
    const t = performance.now() / 1000
    for (const n of nodes) {
      if (n.fx != null) continue
      n.x = (n.x ?? 0) + Math.sin(t * n.pulseSpeed + n.pulsePhase) * 0.12
      n.y = (n.y ?? 0) + Math.cos(t * n.pulseSpeed + n.pulsePhase) * 0.12
    }

    sendPositions()
  }, 16)
}

self.onmessage = (event: MessageEvent<WorkerInMessage>) => {
  const msg = event.data
  switch (msg.type) {
    case 'INIT': {
      initSimulation(msg.nodes, msg.edges, msg.width, msg.height)
      const readyMsg: WorkerOutMessage = { type: 'READY' }
      self.postMessage(readyMsg)
      break
    }

    case 'DRAG_START': {
      const n = nodes.find(nd => nd.id === msg.nodeId)
      if (n) {
        n.fx = n.x
        n.fy = n.y
      }
      break
    }

    case 'DRAG': {
      const n = nodes.find(nd => nd.id === msg.nodeId)
      if (n) {
        n.fx = msg.x
        n.fy = msg.y
      }
      break
    }

    case 'DRAG_END': {
      const n = nodes.find(nd => nd.id === msg.nodeId)
      if (n) {
        n.fx = null
        n.fy = null
      }
      break
    }

    case 'RESIZE': {
      lastWidth = msg.width
      lastHeight = msg.height
      if (simulation) {
        const anchors = computeAnchors(nodes, msg.width, msg.height)
        simulation
          .force('x', forceX<SimNode>(d => anchors.get(d.cluster_id ?? '')?.x ?? msg.width / 2).strength(0.05))
          .force('y', forceY<SimNode>(d => anchors.get(d.cluster_id ?? '')?.y ?? msg.height / 2).strength(0.05))
        simulation.alpha(0.3) // reheat a bit so it settles to the new layout
      }
      break
    }

    case 'UPDATE':
      // Re-init with the last known viewport instead of a hardcoded size.
      initSimulation(msg.nodes, msg.edges, lastWidth, lastHeight)
      break

    case 'TICK':
      break
  }
}
