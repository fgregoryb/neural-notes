import { requireUser } from '~/server/utils/requireUser'
import { useSupabaseServer } from '~/lib/supabaseServer'
import { SEED_CLUSTERS, SEED_NOTES, SEED_CONNECTIONS } from '~/lib/seedData'

export default defineEventHandler(async (event) => {
  const userId = await requireUser(event)
  const supabase = useSupabaseServer()

  // Idempotent: only seed an empty account
  const { count } = await supabase.from('notes').select('id', { count: 'exact', head: true }).eq('user_id', userId)
  if ((count ?? 0) > 0) return { seeded: false, reason: 'account not empty' }

  const now = Date.now()
  const day = 86_400_000

  const noteRows = SEED_NOTES.map(n => ({
    user_id: userId, title: n.title, content: n.content, tags: n.tags,
    context: n.context, source: n.source,
    created_at: new Date(now - n.daysAgo * day).toISOString(),
  }))
  const { data: inserted, error: nErr } = await supabase.from('notes').insert(noteRows).select('id')
  if (nErr || !inserted) throw createError({ statusCode: 500, message: nErr?.message ?? 'seed notes failed' })

  const keyToId = new Map<string, string>()
  SEED_NOTES.forEach((n, i) => keyToId.set(n.key, inserted[i]!.id))

  const clusterRows = SEED_CLUSTERS.map(c => ({
    user_id: userId, name: c.name, color: c.color,
    note_ids: SEED_NOTES.filter(n => n.cluster === c.key).map(n => keyToId.get(n.key)!),
  }))
  const { error: cErr } = await supabase.from('clusters').insert(clusterRows)
  if (cErr) throw createError({ statusCode: 500, message: cErr.message })

  const connRows = SEED_CONNECTIONS.map(c => ({
    note_a_id: keyToId.get(c.a)!, note_b_id: keyToId.get(c.b)!,
    strength: c.strength, kind: c.kind, explanation: c.explanation,
  }))
  const { error: coErr } = await supabase.from('connections').insert(connRows)
  if (coErr) throw createError({ statusCode: 500, message: coErr.message })

  return { seeded: true, notes: inserted.length, connections: connRows.length }
})
