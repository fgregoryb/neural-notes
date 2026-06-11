import type { Note, AnalysisResult } from '~/types'

export function useAI() {
  // Shared state so dashboard + brain pages see the same flags
  const analyzing = useState('ai-analyzing', () => false)
  const error = useState<string | null>('ai-error', () => null)

  async function analyzeNotes(notes: Note[]): Promise<AnalysisResult | null> {
    analyzing.value = true
    error.value = null
    try {
      // Return type is inferred from the typed nitro route (AnalysisResult)
      const result = await $fetch('/api/analyze', {
        method: 'POST',
        body: { notes },
        headers: await useAuthHeaders(),
      })
      return result
    } catch (e) {
      error.value = (e as Error).message
      return null
    } finally {
      analyzing.value = false
    }
  }

  return { analyzing: readonly(analyzing), error: readonly(error), analyzeNotes }
}
