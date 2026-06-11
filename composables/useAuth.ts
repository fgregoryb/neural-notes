import type { User } from '@supabase/supabase-js'
import { useSupabase } from '~/lib/supabase'

export function useAuth() {
  const user = useState<User | null>('auth-user', () => null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  const initialized = useState('auth-initialized', () => false)

  async function init() {
    if (initialized.value) return
    initialized.value = true
    const supabase = useSupabase()
    const { data } = await supabase.auth.getSession()
    user.value = data.session?.user ?? null
    supabase.auth.onAuthStateChange((_event, session) => {
      user.value = session?.user ?? null
    })
  }

  async function loginWithEmail(email: string) {
    loading.value = true
    error.value = null
    try {
      const supabase = useSupabase()
      const { error: err } = await supabase.auth.signInWithOtp({
        email,
        options: { emailRedirectTo: `${window.location.origin}/dashboard` },
      })
      if (err) throw err
    } catch (e) {
      error.value = (e as Error).message
    } finally {
      loading.value = false
    }
  }

  async function logout() {
    const supabase = useSupabase()
    await supabase.auth.signOut()
    await navigateTo('/login')
  }

  return {
    user: readonly(user),
    loading: readonly(loading),
    error: readonly(error),
    init,
    loginWithEmail,
    logout,
  }
}
