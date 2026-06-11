import { createClient } from '@supabase/supabase-js'
import { useRuntimeConfig } from '#imports'
import type { Note, Connection, Cluster } from '~/types'

export type Database = {
  public: {
    Tables: {
      notes: {
        Row: Note
        Insert: Omit<Note, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<Note, 'id' | 'user_id'>>
      }
      connections: {
        Row: Connection
        Insert: Omit<Connection, 'id' | 'created_at'>
        Update: Partial<Omit<Connection, 'id'>>
      }
      clusters: {
        Row: Cluster
        Insert: Omit<Cluster, 'id'>
        Update: Partial<Omit<Cluster, 'id' | 'user_id'>>
      }
    }
  }
}

let _client: ReturnType<typeof createClient<Database>> | null = null

export function useSupabase() {
  if (_client) return _client
  const config = useRuntimeConfig()
  _client = createClient<Database>(
    config.public.supabaseUrl,
    config.public.supabaseAnonKey
  )
  return _client
}
