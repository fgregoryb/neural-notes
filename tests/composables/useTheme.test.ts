import { describe, it, expect, beforeEach, vi } from 'vitest'
import { readonly, ref, type Ref } from 'vue'

const stateMap = new Map<string, Ref<unknown>>()
vi.stubGlobal('useState', <T>(key: string, init: () => T): Ref<T> => {
  if (!stateMap.has(key)) stateMap.set(key, ref(init()) as Ref<unknown>)
  return stateMap.get(key) as Ref<T>
})
vi.stubGlobal('readonly', readonly)
vi.stubGlobal('ref', ref)

import { useTheme } from '~/composables/useTheme'

describe('useTheme', () => {
  beforeEach(() => {
    stateMap.clear()
    document.documentElement.className = ''
    localStorage.clear()
  })

  it('defaults to dark', () => {
    expect(useTheme().theme.value).toBe('dark')
  })

  it('set("light") updates reactive state', () => {
    const t = useTheme()
    t.set('light')
    expect(t.theme.value).toBe('light')
  })

  it('toggle flips dark <-> light', () => {
    const t = useTheme()
    t.set('dark')
    t.toggle()
    expect(t.theme.value).toBe('light')
    t.toggle()
    expect(t.theme.value).toBe('dark')
  })
})
