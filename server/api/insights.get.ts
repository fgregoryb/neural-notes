import Anthropic from '@anthropic-ai/sdk'
import { useSupabaseServer } from '../../lib/supabaseServer'
import { requireUser } from '../utils/requireUser'
import { buildHeatmap, buildEvolution, writingStreak } from '../utils/insightBuckets'
import { buildWeeklyReportPrompt } from '../../lib/prompts'
import type { Note, Insight } from '../../types'

// Cache the AI weekly report so we don't burn tokens on every page load.
// Keyed by `${userId}:${YYYY-MM-DD}` — refreshed at most once per day.
const reportCache = new Map<string, string>()

export default defineEventHandler(async (event): Promise<Insight> => {
  // Identity comes from the validated session token — never from the query
  // string, since this route queries with the service role (bypasses RLS)
  const userId = await requireUser(event)
  const supabase = useSupabaseServer()

  const notesRes = await supabase.from('notes').select('*').eq('user_id', userId)
  const notes = (notesRes.data ?? []) as Note[]
  const noteIds = notes.map(n => n.id)
  const noteById = new Map(notes.map(n => [n.id, n]))

  // Scope connections to this user's notes (note_a_id always belongs to the
  // owner of the connection, so filtering on it is sufficient).
  const connsRes = noteIds.length > 0
    ? await supabase.from('connections').select('*').in('note_a_id', noteIds)
    : { data: [] }
  const connections = connsRes.data ?? []

  const clustersRes = await supabase
    .from('clusters')
    .select('*')
    .eq('user_id', userId)
  const clusters = (clustersRes.data ?? []) as Array<{
    id: string
    name: string
    color: string
    note_ids: string[]
  }>

  // Connection counts per note (both endpoints)
  const connectionCount: Record<string, number> = {}
  for (const c of connections) {
    connectionCount[c.note_a_id] = (connectionCount[c.note_a_id] ?? 0) + 1
    connectionCount[c.note_b_id] = (connectionCount[c.note_b_id] ?? 0) + 1
  }

  const noteSet = new Set(noteIds)
  const connectedNoteIds = new Set(Object.keys(connectionCount))
  const orphaned = notes.filter(n => !connectedNoteIds.has(n.id))

  let mostConnected: (Note & { connection_count: number }) | null = null
  let maxConnections = 0
  for (const [id, count] of Object.entries(connectionCount)) {
    if (count > maxConnections && noteSet.has(id)) {
      maxConnections = count
      const note = noteById.get(id)
      if (note) mostConnected = { ...note, connection_count: count }
    }
  }

  const weekAgo = new Date()
  weekAgo.setDate(weekAgo.getDate() - 7)
  const notesThisWeek = notes.filter(n => new Date(n.created_at) > weekAgo).length

  const heatmap = buildHeatmap(notes)
  const evolution = buildEvolution(notes, clusters)
  const cluster_meta = clusters.map(c => ({ id: c.id, name: c.name, color: c.color }))

  // Tensions — contradicting connections, resolved to both notes
  const tensions: Array<{ a: Note; b: Note; explanation: string }> = []
  for (const c of connections) {
    if (c.kind !== 'tension') continue
    const a = noteById.get(c.note_a_id)
    const b = noteById.get(c.note_b_id)
    if (!a || !b) continue
    tensions.push({ a, b, explanation: c.explanation })
  }

  const { data: profileRow } = await supabase.from('profiles').select('claude_api_key').eq('id', userId).maybeSingle()

  const weeklyReportInput: Parameters<typeof buildWeeklyReport>[1] = {
    clusters,
    notes,
    notesThisWeek,
    tensionCount: tensions.length,
  }
  if (profileRow?.claude_api_key) weeklyReportInput.userClaudeKey = profileRow.claude_api_key
  const weekly_report = await buildWeeklyReport(userId, weeklyReportInput)

  return {
    total_notes: notes.length,
    total_connections: connections.length,
    total_themes: clusters.length,
    writing_streak: writingStreak(notes),
    most_connected_note: mostConnected,
    orphaned_notes: orphaned,
    notes_this_week: notesThisWeek,
    heatmap,
    evolution,
    tensions,
    weekly_report,
    cluster_meta,
  }
})

async function buildWeeklyReport(
  userId: string,
  input: {
    clusters: Array<{ name: string; note_ids: string[] }>
    notes: Note[]
    notesThisWeek: number
    tensionCount: number
    userClaudeKey?: string
  },
): Promise<string> {
  const today = new Date().toISOString().slice(0, 10)
  const cacheKey = `${userId}:${today}`
  const cached = reportCache.get(cacheKey)
  if (cached) return cached

  const fallback = `Esta semana você capturou ${input.notesThisWeek} nota(s). Continue registrando — os padrões aparecem com o tempo.`

  try {
    const config = useRuntimeConfig()
    const apiKey = input.userClaudeKey || config.anthropicApiKey
    if (!apiKey) return fallback

    const clusterCounts = input.clusters.map(c => ({ name: c.name, count: c.note_ids.length }))
    const recentTitles = [...input.notes]
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .map(n => n.title || n.content.slice(0, 40))
      .filter(Boolean)

    const client = new Anthropic({ apiKey })
    const message = await client.messages.create({
      model: 'claude-opus-4-8',
      max_tokens: 400,
      messages: [
        {
          role: 'user',
          content: buildWeeklyReportPrompt({
            clusterCounts,
            recentTitles,
            tensionCount: input.tensionCount,
          }),
        },
      ],
    })

    const textBlock = message.content.find(b => b.type === 'text')
    const report = textBlock && textBlock.type === 'text' ? textBlock.text.trim() : ''
    const result = report || fallback
    reportCache.set(cacheKey, result)
    return result
  } catch {
    return fallback
  }
}
