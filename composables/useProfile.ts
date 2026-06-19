import { useSupabase } from '~/lib/supabase'
import type { Profile } from '~/types'

type SaveableFields = Pick<Profile, 'display_name' | 'avatar_url' | 'language' | 'claude_api_key'>

export function useProfile() {
  const auth = useAuth()
  const profile = useState<Profile | null>('profile', () => null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchProfile() {
    if (!auth.user.value) return
    loading.value = true
    try {
      const supabase = useSupabase()
      const { data, error: err } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', auth.user.value.id)
        .maybeSingle()
      if (err) throw err
      profile.value = data
    } catch (e) {
      error.value = (e as Error).message
    } finally {
      loading.value = false
    }
  }

  async function saveProfile(changes: Partial<SaveableFields>) {
    if (!auth.user.value) return null
    const supabase = useSupabase()
    // Merge with current profile so partial saves don't reset other fields
    const current = profile.value
    const row = {
      id: auth.user.value.id,
      display_name: changes.display_name ?? current?.display_name ?? '',
      avatar_url: changes.avatar_url ?? current?.avatar_url ?? '',
      language: changes.language ?? current?.language ?? 'pt-br',
      claude_api_key: changes.claude_api_key ?? current?.claude_api_key ?? '',
    }
    const { data, error: err } = await supabase
      .from('profiles')
      .upsert(row)
      .select()
      .single()
    if (err) { error.value = err.message; return null }
    profile.value = data
    return data
  }

  return {
    profile: readonly(profile),
    loading: readonly(loading),
    error: readonly(error),
    fetchProfile,
    saveProfile,
  }
}
