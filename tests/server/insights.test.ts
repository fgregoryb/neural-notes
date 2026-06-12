import { describe, it, expect } from 'vitest'
import { buildHeatmap, buildEvolution, writingStreak } from '~/server/utils/insightBuckets'

describe('insightBuckets', () => {
  it('heatmap is 26x7', () => {
    const g = buildHeatmap([])
    expect(g.length).toBe(26)
    expect(g[0]!.length).toBe(7)
  })
  it('counts a recent note in the grid', () => {
    const now = new Date('2026-06-11T12:00:00Z')
    const g = buildHeatmap([{ created_at: '2026-06-10T00:00:00Z' }], now)
    expect(g.flat().reduce((a, b) => a + b, 0)).toBe(1)
  })
  it('ignores notes older than 26 weeks', () => {
    const now = new Date('2026-06-11T12:00:00Z')
    const g = buildHeatmap([{ created_at: '2024-01-01T00:00:00Z' }], now)
    expect(g.flat().reduce((a, b) => a + b, 0)).toBe(0)
  })
  it('evolution returns 6 months in order', () => {
    const now = new Date('2026-06-11')
    const ev = buildEvolution([], [], now)
    expect(ev.length).toBe(6)
    expect(ev[5]!.month).toBe('2026-06')
  })
  it('evolution buckets a note under its cluster', () => {
    const now = new Date('2026-06-11')
    const ev = buildEvolution(
      [{ id: 'n1', created_at: '2026-06-05T00:00:00Z' }],
      [{ id: 'c1', note_ids: ['n1'] }],
      now,
    )
    expect(ev[5]!.byCluster['c1']).toBe(1)
  })
  it('writingStreak counts consecutive days ending today', () => {
    const now = new Date('2026-06-11T12:00:00Z')
    const notes = [
      { created_at: '2026-06-11T08:00:00Z' },
      { created_at: '2026-06-10T08:00:00Z' },
      { created_at: '2026-06-09T08:00:00Z' },
      { created_at: '2026-06-07T08:00:00Z' }, // gap on the 8th
    ]
    expect(writingStreak(notes, now)).toBe(3)
  })
})
