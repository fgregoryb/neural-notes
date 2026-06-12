import { describe, it, expect } from 'vitest'
import { glowSprite } from '~/lib/graphSprites'

describe('glowSprite', () => {
  it('caches sprites by color+radius', () => {
    const a = glowSprite('#7c83ff', 10)
    const b = glowSprite('#7c83ff', 10)
    expect(a).toBe(b)
  })
  it('makes distinct sprites for different colors', () => {
    expect(glowSprite('#7c83ff', 10)).not.toBe(glowSprite('#f472b6', 10))
  })
})
