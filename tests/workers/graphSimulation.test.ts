import { describe, it, expect } from 'vitest'
import { buildNodeMap, mergeNodePositions, resolveLinks, computeAnchors, type SimNode } from '~/workers/graphSimulation.worker'
import type { GraphEdge, GraphNode } from '~/types'

function makeNode(id: string): GraphNode {
  return {
    id,
    title: `Note ${id}`,
    content: 'content',
    tags: [],
    cluster_id: null,
    color: '#ffffff',
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    fx: null,
    fy: null,
    pulsePhase: 0,
    pulseSpeed: 1,
    radius: 10,
  }
}

function makeEdge(id: string, source: string, target: string): GraphEdge {
  return {
    id,
    source,
    target,
    strength: 50,
    explanation: 'related',
    particleOffset: 0,
    particleSpeed: 1,
    kind: 'link',
  }
}

describe('graphSimulation worker helpers', () => {
  it('buildNodeMap maps node ids to node objects', () => {
    const nodes: SimNode[] = [makeNode('a'), makeNode('b')]
    const map = buildNodeMap(nodes)
    expect(map.size).toBe(2)
    expect(map.get('a')).toBe(nodes[0])
    expect(map.get('b')).toBe(nodes[1])
  })

  it('resolveLinks resolves edge endpoints to node objects', () => {
    const nodes: SimNode[] = [makeNode('a'), makeNode('b')]
    const map = buildNodeMap(nodes)
    const links = resolveLinks([makeEdge('e1', 'a', 'b')], map)
    expect(links).toHaveLength(1)
    expect(links[0]?.source).toBe(nodes[0])
    expect(links[0]?.target).toBe(nodes[1])
    expect(links[0]?.id).toBe('e1')
    expect(links[0]?.strength).toBe(50)
    expect(links[0]?.explanation).toBe('related')
  })

  it('resolveLinks drops edges with unknown source or target ids', () => {
    const nodes: SimNode[] = [makeNode('a'), makeNode('b')]
    const map = buildNodeMap(nodes)
    const links = resolveLinks(
      [
        makeEdge('e1', 'a', 'b'),
        makeEdge('e2', 'a', 'missing'),
        makeEdge('e3', 'missing', 'b'),
        makeEdge('e4', 'ghost', 'phantom'),
      ],
      map
    )
    expect(links).toHaveLength(1)
    expect(links[0]?.id).toBe('e1')
  })

  it('resolveLinks returns empty array for no edges', () => {
    expect(resolveLinks([], buildNodeMap([]))).toEqual([])
  })

  it('mergeNodePositions carries over position, velocity and pin of existing nodes', () => {
    const existing: SimNode = { ...makeNode('a'), x: 123, y: 456, vx: 7, vy: -7, fx: 123, fy: 456 }
    const prev = buildNodeMap([existing])
    const merged = mergeNodePositions([makeNode('a'), makeNode('b')], prev)

    expect(merged).toHaveLength(2)
    // existing node keeps its current state
    expect(merged[0]).toMatchObject({ id: 'a', x: 123, y: 456, vx: 7, vy: -7, fx: 123, fy: 456 })
    // new node keeps its incoming coords
    expect(merged[1]).toMatchObject({ id: 'b', x: 0, y: 0 })
  })

  it('mergeNodePositions with empty prev map copies raw nodes (INIT path)', () => {
    const raw = [makeNode('a')]
    const merged = mergeNodePositions(raw, new Map())
    expect(merged[0]).not.toBe(raw[0]) // copied, not aliased
    expect(merged[0]).toMatchObject({ id: 'a', x: 0, y: 0 })
  })
})

describe('computeAnchors', () => {
  it('makes one anchor per distinct cluster', () => {
    const nodes = [{ cluster_id: 'a' }, { cluster_id: 'b' }, { cluster_id: 'a' }, { cluster_id: null }]
    const anchors = computeAnchors(nodes, 800, 600)
    expect(anchors.size).toBe(2)
  })
  it('places anchors within the viewport bounds', () => {
    const anchors = computeAnchors([{ cluster_id: 'a' }], 800, 600)
    const p = anchors.get('a')!
    expect(p.x).toBeGreaterThan(0)
    expect(p.x).toBeLessThan(800)
    expect(p.y).toBeGreaterThan(0)
    expect(p.y).toBeLessThan(600)
  })
})
