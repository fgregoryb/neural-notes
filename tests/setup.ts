// Test setup: happy-dom does not implement the Canvas 2D rendering context.
// Provide a minimal stub so code that pre-renders sprites (lib/graphSprites)
// can run under tests. Only the methods our code actually uses are stubbed.
import { vi } from 'vitest'
import { ref, readonly, computed } from 'vue'

// Expose Vue reactivity primitives as globals (Nuxt auto-imports them in the
// real app; the test environment has no auto-import plugin).
;(globalThis as Record<string, unknown>).computed = computed

// Global stub for useConnections so components that call it work in unit tests.
;(globalThis as Record<string, unknown>).useConnections = vi.fn(() => ({
  connections: readonly(ref([])),
  clusters: readonly(ref([])),
  suggestedTags: readonly(ref({})),
  analyzing: ref(false),
  error: ref(null),
  lastAnalyzedAt: readonly(ref(null)),
  fetchConnections: vi.fn(),
  fetchClusters: vi.fn(),
  runAnalysis: vi.fn(),
}))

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
