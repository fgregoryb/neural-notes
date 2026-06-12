import type { Note } from '~/types'

export function buildHeatmap(notes: Pick<Note, 'created_at'>[], now = new Date()): number[][] {
  const weeks = 26
  const grid: number[][] = Array.from({ length: weeks }, () => Array(7).fill(0))
  const start = new Date(now)
  start.setHours(0, 0, 0, 0)
  start.setDate(start.getDate() - weeks * 7)
  for (const n of notes) {
    const d = new Date(n.created_at)
    const diffDays = Math.floor((d.getTime() - start.getTime()) / 86_400_000)
    if (diffDays < 0 || diffDays >= weeks * 7) continue
    const w = Math.floor(diffDays / 7)
    const day = diffDays % 7
    grid[w]![day]!++
  }
  return grid
}

export function buildEvolution(
  notes: Pick<Note, 'id' | 'created_at'>[],
  clusters: { id: string; note_ids: string[] }[],
  now = new Date(),
): Array<{ month: string; byCluster: Record<string, number> }> {
  const months: string[] = []
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
    months.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`)
  }
  const noteCluster = new Map<string, string>()
  for (const c of clusters) for (const id of c.note_ids) noteCluster.set(id, c.id)
  return months.map(month => {
    const byCluster: Record<string, number> = {}
    for (const n of notes) {
      if (n.created_at.slice(0, 7) !== month) continue
      const c = noteCluster.get(n.id) ?? 'none'
      byCluster[c] = (byCluster[c] ?? 0) + 1
    }
    return { month, byCluster }
  })
}

export function writingStreak(notes: Pick<Note, 'created_at'>[], now = new Date()): number {
  const days = new Set(notes.map(n => new Date(n.created_at).toISOString().slice(0, 10)))
  let streak = 0
  const cursor = new Date(now)
  cursor.setHours(0, 0, 0, 0)
  // allow today OR yesterday to start the streak
  if (!days.has(cursor.toISOString().slice(0, 10))) cursor.setDate(cursor.getDate() - 1)
  while (days.has(cursor.toISOString().slice(0, 10))) {
    streak++
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}
