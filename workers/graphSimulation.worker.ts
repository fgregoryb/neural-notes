// This file runs in a Web Worker — no DOM access, no Vue reactivity.
import {
  forceSimulation,
  forceManyBody,
  forceLink,
  forceCenter,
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

  simulation = forceSimulation<SimNode, SimLink>(nodes)
    .force('charge', forceManyBody<SimNode>().strength(-200))
    .force(
      'link',
      forceLink<SimNode, SimLink>(links)
        .id(d => d.id)
        .distance(d => 200 - d.strength)
        .strength(0.4)
    )
    .force('center', forceCenter(width / 2, height / 2))
    .force('collide', forceCollide<SimNode>(d => d.radius + 8))
    .alphaTarget(0.05) // keep simulation "breathing" forever
    .alphaDecay(0) // never stops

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

    case 'RESIZE':
      lastWidth = msg.width
      lastHeight = msg.height
      simulation?.force('center', forceCenter(msg.width / 2, msg.height / 2))
      break

    case 'UPDATE':
      // Re-init with the last known viewport instead of a hardcoded size.
      initSimulation(msg.nodes, msg.edges, lastWidth, lastHeight)
      break

    case 'TICK':
      break
  }
}
