import { createClient } from '@supabase/supabase-js'
import { useRuntimeConfig } from '#imports'
import type { Database } from './supabase'

export function useSupabaseServer() {
  const config = useRuntimeConfig()
  return createClient<Database>(
    config.public.supabaseUrl,
    config.supabaseServiceKey,
    { auth: { autoRefreshToken: false, persistSession: false } }
  )
}
