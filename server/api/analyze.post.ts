import Anthropic from '@anthropic-ai/sdk'
import { buildAnalysisPrompt } from '../../lib/prompts'
import { requireUser } from '../utils/requireUser'
import { useSupabaseServer } from '../../lib/supabaseServer'
import type { Note, AnalysisResult } from '../../types'

const MAX_NOTES_PER_ANALYSIS = 200

export default defineEventHandler(async (event): Promise<AnalysisResult> => {
  const userId = await requireUser(event)

  const config = useRuntimeConfig()
  const { notes } = await readBody<{ notes: Note[] }>(event)

  if (!notes || notes.length === 0) {
    throw createError({ statusCode: 400, message: 'notes array is required' })
  }
  if (notes.length > MAX_NOTES_PER_ANALYSIS) {
    throw createError({ statusCode: 413, message: `Too many notes (max ${MAX_NOTES_PER_ANALYSIS})` })
  }

  const supabase = useSupabaseServer()
  const { data: profileRow } = await supabase.from('profiles').select('claude_api_key').eq('id', userId).maybeSingle()
  const apiKey = profileRow?.claude_api_key || config.anthropicApiKey
  const client = new Anthropic({ apiKey })

  const message = await client.messages.create({
    model: 'claude-opus-4-8',
    max_tokens: 4096,
    messages: [
      {
        role: 'user',
        content: buildAnalysisPrompt(notes),
      },
    ],
  })

  const textBlock = message.content.find(b => b.type === 'text')
  if (!textBlock || textBlock.type !== 'text') {
    throw createError({ statusCode: 500, message: 'No text response from Claude' })
  }

  // Claude sometimes wraps output in markdown fences despite instructions
  const cleaned = textBlock.text
    .trim()
    .replace(/^```(?:json)?\s*/, '')
    .replace(/\s*```$/, '')

  let result: AnalysisResult
  try {
    result = JSON.parse(cleaned) as AnalysisResult
  } catch {
    throw createError({ statusCode: 500, message: 'Claude returned invalid JSON' })
  }

  return result
})
