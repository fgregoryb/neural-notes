import { createClient } from '@supabase/supabase-js'
import { useRuntimeConfig } from '#imports'
import type { Note, Connection, Cluster, Profile } from '~/types'

// Interfaces lack implicit index signatures, so they fail postgrest-js's
// `Record<string, unknown>` constraint and collapse query types to `never`.
// Mapping them through this helper restores assignability.
type Mapped<T> = { [K in keyof T]: T[K] }

export type Database = {
  public: {
    Tables: {
      notes: {
        Row: Mapped<Note>
        // created_at is normally DB-defaulted, but the seed pipeline backdates
        // it to spread notes over time, so it is accepted as an optional insert
        Insert: Mapped<Omit<Note, 'id' | 'created_at' | 'updated_at'>> & { created_at?: string }
        Update: Partial<Mapped<Omit<Note, 'id' | 'user_id'>>>
        Relationships: []
      }
      connections: {
        Row: Mapped<Connection>
        Insert: Mapped<Omit<Connection, 'id' | 'created_at'>>
        Update: Partial<Mapped<Omit<Connection, 'id'>>>
        Relationships: []
      }
      clusters: {
        Row: Mapped<Cluster>
        Insert: Mapped<Omit<Cluster, 'id'>>
        Update: Partial<Mapped<Omit<Cluster, 'id' | 'user_id'>>>
        Relationships: []
      }
      profiles: {
        Row: Mapped<Profile>
        Insert: Mapped<Omit<Profile, 'updated_at'>> & { language?: string; claude_api_key?: string }
        Update: Partial<Mapped<Omit<Profile, 'id'>>>
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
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
