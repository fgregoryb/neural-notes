import { describe, it, expect } from 'vitest'
import { SEED_NOTES, SEED_CONNECTIONS, SEED_CLUSTERS } from '~/lib/seedData'

const keys = new Set(SEED_NOTES.map(n => n.key))

describe('seedData', () => {
  it('every connection references existing note keys', () => {
    for (const c of SEED_CONNECTIONS) {
      expect(keys.has(c.a)).toBe(true)
      expect(keys.has(c.b)).toBe(true)
    }
  })
  it('every note belongs to a defined cluster', () => {
    const cl = new Set(SEED_CLUSTERS.map(c => c.key))
    for (const n of SEED_NOTES) expect(cl.has(n.cluster)).toBe(true)
  })
  it('has exactly 3 tensions', () => {
    expect(SEED_CONNECTIONS.filter(c => c.kind === 'tension').length).toBe(3)
  })
  it('has exactly 4 orphan notes', () => {
    const linked = new Set(SEED_CONNECTIONS.flatMap(c => [c.a, c.b]))
    expect(SEED_NOTES.filter(n => !linked.has(n.key)).length).toBe(4)
  })
  it('hub note is strictly the most connected', () => {
    const count = (k: string) => SEED_CONNECTIONS.filter(c => c.a === k || c.b === k).length
    const others = SEED_NOTES.filter(n => n.key !== 'n_hub_vale_pena').map(n => count(n.key))
    expect(count('n_hub_vale_pena')).toBeGreaterThan(Math.max(...others))
  })
  it('has ~40 notes and ~50 connections', () => {
    expect(SEED_NOTES.length).toBeGreaterThanOrEqual(38)
    expect(SEED_NOTES.length).toBeLessThanOrEqual(44)
    expect(SEED_CONNECTIONS.length).toBeGreaterThanOrEqual(46)
    expect(SEED_CONNECTIONS.length).toBeLessThanOrEqual(56)
  })
})
