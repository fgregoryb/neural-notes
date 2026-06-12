import type { Note } from '~/types'

export function buildAnalysisPrompt(notes: Note[]): string {
  const notesList = notes
    .map(n => `<note id="${n.id}">\n<title>${n.title}</title>\n<content>${n.content}</content>\n<tags>${n.tags.join(', ')}</tags>\n</note>`)
    .join('\n\n')

  return `You are an expert in knowledge management and cognitive science. Analyze the following personal notes and discover the hidden connections between them.

${notesList}

Return a JSON object with this exact schema:
{
  "connections": [
    {
      "note_a_id": "uuid",
      "note_b_id": "uuid",
      "strength": 85,
      "explanation": "These notes connect because...",
      "kind": "link"
    }
  ],
  "clusters": [
    {
      "name": "Theme Name",
      "color": "#6366f1",
      "note_ids": ["uuid1", "uuid2"]
    }
  ],
  "insights": {
    "recurring_themes": ["theme1", "theme2"],
    "contradictions": [
      { "note_a_id": "uuid", "note_b_id": "uuid", "description": "..." }
    ],
    "unanswered_questions": ["What if...?"],
    "orphaned_note_ids": ["uuid"]
  },
  "suggested_tags": [
    { "note_id": "uuid", "tags": ["tag1", "tag2"] }
  ]
}

Rules:
- Only create connections with strength >= 40
- Every note must appear in exactly one cluster
- Choose cluster colors from: #6366f1, #8b5cf6, #ec4899, #f59e0b, #10b981, #3b82f6, #ef4444
- Write explanations in the same language as the notes
- Return ONLY valid JSON, no markdown fences
- Set "kind" to "tension" only when two notes genuinely contradict each other; otherwise "link"
- For "suggested_tags", suggest 1-3 short lowercase tags per note based on its content, in the notes' language`
}
