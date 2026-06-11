import { useSupabaseServer } from '../../lib/supabaseServer'
import type { Note, Insight } from '../../types'

export default defineEventHandler(async (event): Promise<Insight> => {
  const supabase = useSupabaseServer()
  const query = getQuery(event)
  const userId = query['user_id'] as string

  if (!userId) throw createError({ statusCode: 400, message: 'user_id required' })

  const notesRes = await supabase.from('notes').select('*').eq('user_id', userId)
  const notes = notesRes.data ?? []
  const noteIds = notes.map(n => n.id)

  // Scope connections to this user's notes (note_a_id always belongs to the
  // owner of the connection, so filtering on it is sufficient).
  const connsRes = noteIds.length > 0
    ? await supabase.from('connections').select('*').in('note_a_id', noteIds)
    : { data: [] }
  const connections = connsRes.data ?? []

  const noteSet = new Set(noteIds)
  const connectionCount: Record<string, number> = {}
  for (const c of connections) {
    connectionCount[c.note_a_id] = (connectionCount[c.note_a_id] ?? 0) + 1
    connectionCount[c.note_b_id] = (connectionCount[c.note_b_id] ?? 0) + 1
  }

  const connectedNoteIds = new Set(Object.keys(connectionCount))
  const orphaned = notes.filter(n => !connectedNoteIds.has(n.id))

  let mostConnected: Note | null = null
  let maxConnections = 0
  for (const [id, count] of Object.entries(connectionCount)) {
    if (count > maxConnections && noteSet.has(id)) {
      maxConnections = count
      mostConnected = notes.find(n => n.id === id) ?? null
    }
  }

  const weekAgo = new Date()
  weekAgo.setDate(weekAgo.getDate() - 7)
  const notesThisWeek = notes.filter(n => new Date(n.created_at) > weekAgo).length

  return {
    total_notes: notes.length,
    total_connections: connections.length,
    most_connected_note: mostConnected,
    orphaned_notes: orphaned,
    top_themes: [],
    notes_this_week: notesThisWeek,
  }
})
