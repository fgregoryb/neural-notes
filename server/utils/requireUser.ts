import type { H3Event } from 'h3'
import { useSupabaseServer } from '../../lib/supabaseServer'

// Validates the Supabase access token from the Authorization header and
// returns the authenticated user's id. Throws 401 otherwise.
export async function requireUser(event: H3Event): Promise<string> {
  const authHeader = getHeader(event, 'authorization')
  const token = authHeader?.replace(/^Bearer\s+/i, '')
  if (!token) {
    throw createError({ statusCode: 401, message: 'Authentication required' })
  }

  const supabase = useSupabaseServer()
  const { data, error } = await supabase.auth.getUser(token)
  if (error || !data.user) {
    throw createError({ statusCode: 401, message: 'Invalid or expired session' })
  }
  return data.user.id
}
