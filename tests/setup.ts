// Test setup: happy-dom does not implement the Canvas 2D rendering context.
// Provide a minimal stub so code that pre-renders sprites (lib/graphSprites)
// can run under tests. Only the methods our code actually uses are stubbed.
import { vi } from 'vitest'

const proto = (globalThis as unknown as {
  HTMLCanvasElement?: { prototype: { getContext: unknown } }
}).HTMLCanvasElement?.prototype

if (proto && (!proto.getContext || (proto.getContext as { _stubbed?: boolean })._stubbed !== true)) {
  const stub = vi.fn(() => ({
    createRadialGradient: () => ({ addColorStop: () => {} }),
    fillRect: () => {},
    set fillStyle(_v: unknown) {},
    get fillStyle() {
      return ''
    },
  })) as unknown as { _stubbed?: boolean }
  stub._stubbed = true
  proto.getContext = stub
}
