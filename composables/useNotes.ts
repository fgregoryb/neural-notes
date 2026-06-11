import { useSupabase } from '~/lib/supabase'
import type { Note } from '~/types'

export function useNotes() {
  const auth = useAuth()
  const notes = useState<Note[]>('notes', () => [])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchNotes() {
    if (!auth.user.value) return
    loading.value = true
    try {
      const supabase = useSupabase()
      const { data, error: err } = await supabase
        .from('notes')
        .select('*')
        .order('updated_at', { ascending: false })
      if (err) throw err
      notes.value = data ?? []
    } catch (e) {
      error.value = (e as Error).message
    } finally {
      loading.value = false
    }
  }

  async function createNote(partial: Partial<Pick<Note, 'title' | 'content' | 'tags' | 'context'>>) {
    if (!auth.user.value) return null
    const supabase = useSupabase()
    const insert = {
      user_id: auth.user.value.id,
      title: partial.title ?? 'Sem título',
      content: partial.content ?? '',
      tags: partial.tags ?? [],
      context: partial.context ?? ('personal' as const),
      source: 'manual' as const,
    }
    const { data, error: err } = await supabase.from('notes').insert(insert).select().single()
    if (err) { error.value = err.message; return null }
    notes.value.unshift(data)
    return data
  }

  async function updateNote(id: string, changes: Partial<Pick<Note, 'title' | 'content' | 'tags' | 'context'>>) {
    const supabase = useSupabase()
    const { data, error: err } = await supabase
      .from('notes')
      .update(changes)
      .eq('id', id)
      .select()
      .single()
    if (err) { error.value = err.message; return null }
    const idx = notes.value.findIndex(n => n.id === id)
    if (idx !== -1) notes.value[idx] = data
    return data
  }

  async function deleteNote(id: string) {
    const supabase = useSupabase()
    const { error: err } = await supabase.from('notes').delete().eq('id', id)
    if (err) { error.value = err.message; return false }
    notes.value = notes.value.filter(n => n.id !== id)
    return true
  }

  function getNote(id: string) {
    return notes.value.find(n => n.id === id) ?? null
  }

  return {
    notes: readonly(notes),
    loading: readonly(loading),
    error: readonly(error),
    fetchNotes,
    createNote,
    updateNote,
    deleteNote,
    getNote,
  }
}
