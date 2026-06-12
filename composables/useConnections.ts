import { useSupabase } from '~/lib/supabase'
import type { Note, Connection, Cluster, AnalysisResult } from '~/types'

export function useConnections() {
  const ai = useAI()
  const notes = useNotes()
  const connections = useState<Connection[]>('connections', () => [])
  const clusters = useState<Cluster[]>('clusters', () => [])
  const suggestedTags = useState<Record<string, string[]>>('suggested-tags', () => ({}))
  const lastAnalyzedAt = useState<string | null>('last-analyzed-at', () => null)

  async function fetchConnections() {
    const auth = useAuth()
    if (!auth.user.value) return
    const supabase = useSupabase()
    const { data } = await supabase.from('connections').select('*')
    connections.value = data ?? []
  }

  async function fetchClusters() {
    const auth = useAuth()
    if (!auth.user.value) return
    const supabase = useSupabase()
    const { data } = await supabase.from('clusters').select('*')
    clusters.value = data ?? []
  }

  async function runAnalysis() {
    const auth = useAuth()
    if (!auth.user.value || notes.notes.value.length < 2) return

    // notes.notes is DeepReadonly — copy into a mutable array for the request body
    const result = await ai.analyzeNotes([...notes.notes.value] as Note[])
    if (!result) return

    try {
      await persistAnalysis(result, auth.user.value.id)
    } catch (e) {
      useState<string | null>('ai-error', () => null).value = (e as Error).message
      return
    }
    await Promise.all([fetchConnections(), fetchClusters()])
    lastAnalyzedAt.value = new Date().toISOString()

    const known = new Set(notes.notes.value.map(n => n.id))
    const map: Record<string, string[]> = {}
    for (const s of result.suggested_tags ?? []) {
      if (known.has(s.note_id)) map[s.note_id] = s.tags
    }
    suggestedTags.value = map
  }

  async function persistAnalysis(result: AnalysisResult, userId: string) {
    const supabase = useSupabase()
    const noteIds = notes.notes.value.map(n => n.id)
    const knownIds = new Set(noteIds)

    // The model can hallucinate or be prompt-injected into emitting foreign
    // note ids — only persist references to notes this user actually owns
    const validConnections = result.connections.filter(
      c => knownIds.has(c.note_a_id) && knownIds.has(c.note_b_id)
    )
    const validClusters = result.clusters
      .map(c => ({ ...c, note_ids: c.note_ids.filter(id => knownIds.has(id)) }))
      .filter(c => c.note_ids.length > 0)

    // Delete old connections and clusters first
    const delConns = await supabase.from('connections').delete().in('note_a_id', noteIds)
    if (delConns.error) throw new Error(delConns.error.message)
    const delClusters = await supabase.from('clusters').delete().eq('user_id', userId)
    if (delClusters.error) throw new Error(delClusters.error.message)

    if (validConnections.length > 0) {
      const { error } = await supabase.from('connections').insert(
        validConnections.map(c => ({
          note_a_id: c.note_a_id,
          note_b_id: c.note_b_id,
          strength: c.strength,
          explanation: c.explanation,
          kind: c.kind,
        }))
      )
      if (error) throw new Error(error.message)
    }

    if (validClusters.length > 0) {
      const { error } = await supabase.from('clusters').insert(
        validClusters.map(c => ({
          user_id: userId,
          name: c.name,
          color: c.color,
          note_ids: c.note_ids,
        }))
      )
      if (error) throw new Error(error.message)
    }
  }

  return {
    connections: readonly(connections),
    clusters: readonly(clusters),
    suggestedTags: readonly(suggestedTags),
    analyzing: ai.analyzing,
    error: ai.error,
    lastAnalyzedAt: readonly(lastAnalyzedAt),
    fetchConnections,
    fetchClusters,
    runAnalysis,
  }
}
