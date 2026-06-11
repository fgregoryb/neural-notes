import { useSupabase } from '~/lib/supabase'
import type { Note, Connection, Cluster, AnalysisResult } from '~/types'

export function useConnections() {
  const ai = useAI()
  const notes = useNotes()
  const connections = useState<Connection[]>('connections', () => [])
  const clusters = useState<Cluster[]>('clusters', () => [])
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

    await persistAnalysis(result, auth.user.value.id)
    await Promise.all([fetchConnections(), fetchClusters()])
    lastAnalyzedAt.value = new Date().toISOString()
  }

  async function persistAnalysis(result: AnalysisResult, userId: string) {
    const supabase = useSupabase()
    // Delete old connections and clusters first
    const noteIds = notes.notes.value.map(n => n.id)
    await supabase.from('connections').delete().in('note_a_id', noteIds)
    await supabase.from('clusters').delete().eq('user_id', userId)

    // Insert new connections
    if (result.connections.length > 0) {
      await supabase.from('connections').insert(
        result.connections.map(c => ({
          note_a_id: c.note_a_id,
          note_b_id: c.note_b_id,
          strength: c.strength,
          explanation: c.explanation,
        }))
      )
    }

    // Insert new clusters
    if (result.clusters.length > 0) {
      await supabase.from('clusters').insert(
        result.clusters.map(c => ({
          user_id: userId,
          name: c.name,
          color: c.color,
          note_ids: c.note_ids,
        }))
      )
    }
  }

  return {
    connections: readonly(connections),
    clusters: readonly(clusters),
    analyzing: ai.analyzing,
    lastAnalyzedAt: readonly(lastAnalyzedAt),
    fetchConnections,
    fetchClusters,
    runAnalysis,
  }
}
