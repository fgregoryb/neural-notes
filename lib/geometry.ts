// lib/geometry.ts
// Pure geometry helpers — no DOM, no canvas, fully unit-testable.

/**
 * Shortest distance from point (px, py) to the line segment (ax, ay)–(bx, by).
 * Clamps the projection to the segment, so distances beyond the endpoints
 * are measured to the nearest endpoint. A zero-length segment degenerates
 * to point-to-point distance.
 */
export function pointToSegmentDist(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number
): number {
  const dx = bx - ax
  const dy = by - ay
  const lenSq = dx * dx + dy * dy
  if (lenSq === 0) return Math.hypot(px - ax, py - ay)
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lenSq))
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy))
}
