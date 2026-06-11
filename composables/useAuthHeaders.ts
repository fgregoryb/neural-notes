import { useSupabase } from '~/lib/supabase'

// Builds the Authorization header for server API routes, which validate the
// Supabase access token instead of trusting client-supplied user ids.
export async function useAuthHeaders(): Promise<Record<string, string>> {
  const supabase = useSupabase()
  const { data } = await supabase.auth.getSession()
  const token = data.session?.access_token
  return token ? { Authorization: `Bearer ${token}` } : {}
}
