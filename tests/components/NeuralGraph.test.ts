import { describe, it, expect } from 'vitest'
import { pointToSegmentDist } from '~/lib/geometry'

describe('pointToSegmentDist (NeuralGraph edge hit testing)', () => {
  it('returns perpendicular distance to the segment midpoint', () => {
    // Horizontal segment from (0,0) to (10,0); point at (5,3) is directly
    // above the midpoint, so distance is the perpendicular drop: 3.
    expect(pointToSegmentDist(5, 3, 0, 0, 10, 0)).toBeCloseTo(3)
  })

  it('returns 0 for a point exactly on the segment', () => {
    expect(pointToSegmentDist(5, 0, 0, 0, 10, 0)).toBeCloseTo(0)
  })

  it('clamps to the nearest endpoint when the projection falls outside the segment', () => {
    // Point beyond the b-endpoint: nearest point is (10,0), distance = hypot(3,4) = 5
    expect(pointToSegmentDist(13, 4, 0, 0, 10, 0)).toBeCloseTo(5)
    // Point before the a-endpoint: nearest point is (0,0), distance = hypot(-3,4) = 5
    expect(pointToSegmentDist(-3, 4, 0, 0, 10, 0)).toBeCloseTo(5)
  })

  it('degenerates to point-to-point distance for a zero-length segment', () => {
    expect(pointToSegmentDist(3, 4, 0, 0, 0, 0)).toBeCloseTo(5)
    expect(pointToSegmentDist(7, 7, 7, 7, 7, 7)).toBeCloseTo(0)
  })

  it('handles diagonal segments', () => {
    // Segment (0,0)-(10,10); point (10,0) projects to (5,5), distance = hypot(5,5)
    expect(pointToSegmentDist(10, 0, 0, 0, 10, 10)).toBeCloseTo(Math.hypot(5, 5))
  })
})
