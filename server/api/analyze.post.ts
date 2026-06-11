import Anthropic from '@anthropic-ai/sdk'
import { buildAnalysisPrompt } from '../../lib/prompts'
import type { Note, AnalysisResult } from '../../types'

export default defineEventHandler(async (event): Promise<AnalysisResult> => {
  const config = useRuntimeConfig()
  const { notes } = await readBody<{ notes: Note[] }>(event)

  if (!notes || notes.length === 0) {
    throw createError({ statusCode: 400, message: 'notes array is required' })
  }

  const client = new Anthropic({ apiKey: config.anthropicApiKey })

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
