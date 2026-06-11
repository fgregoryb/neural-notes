import { beforeEach, describe, expect, it, vi } from 'vitest'
import { readonly, ref, type Ref } from 'vue'
import type { Note } from '~/types'

// Mock the Supabase client module before importing the composable.
// `mockFrom` is swapped per-test to control what each query chain resolves to.
const mockFrom = vi.fn()
vi.mock('~/lib/supabase', () => ({
  useSupabase: () => ({ from: mockFrom }),
}))

// Stub Nuxt auto-imports as globals. The composable references them as free
// identifiers, which fall back to globalThis when running outside Nuxt.
const stateMap = new Map<string, Ref<unknown>>()
vi.stubGlobal('useState', <T>(key: string, init: () => T): Ref<T> => {
  if (!stateMap.has(key)) stateMap.set(key, ref(init()) as Ref<unknown>)
  return stateMap.get(key) as Ref<T>
})
vi.stubGlobal('ref', ref)
vi.stubGlobal('readonly', readonly)

const authUser = ref<{ id: string } | null>({ id: 'user-1' })
vi.stubGlobal('useAuth', () => ({ user: authUser }))

import { useNotes } from '~/composables/useNotes'

function makeNote(overrides: Partial<Note> = {}): Note {
  return {
    id: 'note-1',
    user_id: 'user-1',
    title: 'Title',
    content: 'Content',
    tags: [],
    context: 'personal',
    source: 'manual',
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-01-01T00:00:00Z',
    ...overrides,
  }
}

/**
 * Returns a self-chaining, awaitable mock of a PostgREST query builder.
 * Every method returns the chain itself; awaiting it resolves to `result`.
 */
function chainResolving(result: { data?: unknown; error?: { message: string } | null }) {
  const chain: Record<string, unknown> = {}
  for (const method of ['select', 'order', 'insert', 'update', 'delete', 'eq', 'single']) {
    chain[method] = vi.fn(() => chain)
  }
  chain.then = (resolve: (value: unknown) => unknown) =>
    Promise.resolve({ data: null, error: null, ...result }).then(resolve)
  return chain
}

function seedNotes(notes: Note[]) {
  const state = stateMap.get('notes') as Ref<Note[]> | undefined
  if (state) state.value = notes
  else stateMap.set('notes', ref(notes) as Ref<unknown>)
}

beforeEach(() => {
  stateMap.clear()
  mockFrom.mockReset()
  authUser.value = { id: 'user-1' }
})

describe('useNotes', () => {
  describe('createNote', () => {
    it('inserts the created note at the front of the cache', async () => {
      const existing = makeNote({ id: 'old-note' })
      seedNotes([existing])
      const created = makeNote({ id: 'new-note', title: 'New' })
      mockFrom.mockReturnValue(chainResolving({ data: created }))

      const { notes, createNote } = useNotes()
      const result = await createNote({ title: 'New' })

      expect(result).toEqual(created)
      expect(notes.value).toHaveLength(2)
      expect(notes.value[0]?.id).toBe('new-note')
      expect(notes.value[1]?.id).toBe('old-note')
    })

    it('applies defaults to the insert payload', async () => {
      const chain = chainResolving({ data: makeNote() })
      mockFrom.mockReturnValue(chain)

      const { createNote } = useNotes()
      await createNote({})

      expect(chain.insert).toHaveBeenCalledWith({
        user_id: 'user-1',
        title: 'Sem título',
        content: '',
        tags: [],
        context: 'personal',
        source: 'manual',
      })
    })

    it('returns null and does not touch the cache when unauthenticated', async () => {
      authUser.value = null
      const { notes, createNote } = useNotes()

      const result = await createNote({ title: 'x' })

      expect(result).toBeNull()
      expect(mockFrom).not.toHaveBeenCalled()
      expect(notes.value).toHaveLength(0)
    })

    it('sets error and returns null on failure', async () => {
      mockFrom.mockReturnValue(chainResolving({ data: null, error: { message: 'insert failed' } }))
      const { notes, error, createNote } = useNotes()

      const result = await createNote({ title: 'x' })

      expect(result).toBeNull()
      expect(error.value).toBe('insert failed')
      expect(notes.value).toHaveLength(0)
    })
  })

  describe('updateNote', () => {
    it('replaces exactly the matching note in the cache', async () => {
      const a = makeNote({ id: 'a', title: 'A' })
      const b = makeNote({ id: 'b', title: 'B' })
      seedNotes([a, b])
      const updatedB = makeNote({ id: 'b', title: 'B v2' })
      mockFrom.mockReturnValue(chainResolving({ data: updatedB }))

      const { notes, updateNote } = useNotes()
      const result = await updateNote('b', { title: 'B v2' })

      expect(result).toEqual(updatedB)
      expect(notes.value).toHaveLength(2)
      expect(notes.value[0]?.title).toBe('A')
      expect(notes.value[1]?.title).toBe('B v2')
    })

    it('sets error and leaves the cache intact on failure', async () => {
      const a = makeNote({ id: 'a', title: 'A' })
      seedNotes([a])
      mockFrom.mockReturnValue(chainResolving({ data: null, error: { message: 'update failed' } }))

      const { notes, error, updateNote } = useNotes()
      const result = await updateNote('a', { title: 'nope' })

      expect(result).toBeNull()
      expect(error.value).toBe('update failed')
      expect(notes.value[0]?.title).toBe('A')
    })
  })

  describe('deleteNote', () => {
    it('removes the note from the cache', async () => {
      seedNotes([makeNote({ id: 'a' }), makeNote({ id: 'b' })])
      mockFrom.mockReturnValue(chainResolving({}))

      const { notes, deleteNote } = useNotes()
      const result = await deleteNote('a')

      expect(result).toBe(true)
      expect(notes.value).toHaveLength(1)
      expect(notes.value[0]?.id).toBe('b')
    })

    it('keeps the cache and returns false on failure', async () => {
      seedNotes([makeNote({ id: 'a' })])
      mockFrom.mockReturnValue(chainResolving({ error: { message: 'delete failed' } }))

      const { notes, error, deleteNote } = useNotes()
      const result = await deleteNote('a')

      expect(result).toBe(false)
      expect(error.value).toBe('delete failed')
      expect(notes.value).toHaveLength(1)
    })
  })

  describe('getNote', () => {
    it('returns the matching note', () => {
      const a = makeNote({ id: 'a' })
      seedNotes([a])
      const { getNote } = useNotes()
      expect(getNote('a')).toEqual(a)
    })

    it('returns null for a missing id', () => {
      seedNotes([makeNote({ id: 'a' })])
      const { getNote } = useNotes()
      expect(getNote('does-not-exist')).toBeNull()
    })
  })

  describe('fetchNotes', () => {
    it('stores fetched notes ordered by the backend', async () => {
      const rows = [makeNote({ id: 'newest' }), makeNote({ id: 'oldest' })]
      mockFrom.mockReturnValue(chainResolving({ data: rows }))

      const { notes, loading, fetchNotes } = useNotes()
      await fetchNotes()

      expect(notes.value.map(n => n.id)).toEqual(['newest', 'oldest'])
      expect(loading.value).toBe(false)
    })

    it('does nothing when unauthenticated', async () => {
      authUser.value = null
      const { fetchNotes } = useNotes()
      await fetchNotes()
      expect(mockFrom).not.toHaveBeenCalled()
    })
  })
})
