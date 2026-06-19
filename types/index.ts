// types/index.ts

export interface Note {
  id: string
  user_id: string
  title: string
  content: string
  tags: string[]
  context: 'work' | 'personal' | 'reading' | 'other'
  source: 'manual' | 'clip' | 'voice'
  created_at: string
  updated_at: string
}

export interface Connection {
  id: string
  note_a_id: string
  note_b_id: string
  strength: number          // 0–100
  explanation: string
  kind: 'link' | 'tension'
  created_at: string
}

export interface Cluster {
  id: string
  user_id: string
  name: string
  color: string             // hex
  note_ids: string[]
}

export interface Profile {
  id: string
  display_name: string
  avatar_url: string         // data URL or http(s) URL
  language: string           // 'pt-br' | 'en' | 'es'
  claude_api_key: string     // user's own Anthropic key (empty = use server default)
  updated_at: string
}

// Graph node — enriched note for d3
export interface GraphNode {
  id: string
  title: string
  content: string
  tags: string[]
  cluster_id: string | null
  color: string
  // d3-force mutable fields
  x: number
  y: number
  vx: number
  vy: number
  fx: number | null
  fy: number | null
  // animation state
  pulsePhase: number        // random offset for Math.sin
  pulseSpeed: number        // random speed multiplier
  radius: number
}

export interface GraphEdge {
  id: string
  source: string            // note_a_id (d3 resolves to GraphNode)
  target: string            // note_b_id
  strength: number          // 0–100
  explanation: string
  kind: 'link' | 'tension'
  // animation state
  particleOffset: number    // 0–1, progresses each frame
  particleSpeed: number
}

// Message format sent to/from Web Worker
export type WorkerInMessage =
  | { type: 'INIT'; nodes: GraphNode[]; edges: GraphEdge[]; width: number; height: number }
  | { type: 'TICK' }
  | { type: 'DRAG_START'; nodeId: string }
  | { type: 'DRAG'; nodeId: string; x: number; y: number }
  | { type: 'DRAG_END'; nodeId: string }
  | { type: 'RESIZE'; width: number; height: number }
  | { type: 'UPDATE'; nodes: GraphNode[]; edges: GraphEdge[] }

export type WorkerOutMessage =
  | { type: 'POSITIONS'; nodes: Array<{ id: string; x: number; y: number }> }
  | { type: 'READY' }

// Claude API analysis output
export interface AnalysisResult {
  connections: Array<{
    note_a_id: string
    note_b_id: string
    strength: number
    explanation: string
    kind: 'link' | 'tension'
  }>
  clusters: Array<{
    name: string
    color: string
    note_ids: string[]
  }>
  insights: {
    recurring_themes: string[]
    contradictions: Array<{ note_a_id: string; note_b_id: string; description: string }>
    unanswered_questions: string[]
    orphaned_note_ids: string[]
  }
  suggested_tags: Array<{ note_id: string; tags: string[] }>
}

export interface Insight {
  total_notes: number
  total_connections: number
  total_themes: number
  writing_streak: number
  most_connected_note: (Note & { connection_count: number }) | null
  orphaned_notes: Note[]
  notes_this_week: number
  // 26 weeks × 7 days, each = note count on that day
  heatmap: number[][]
  // one bucket per month (last 6): { month: 'YYYY-MM', byCluster: Record<clusterId, count> }
  evolution: Array<{ month: string; byCluster: Record<string, number> }>
  tensions: Array<{ a: Note; b: Note; explanation: string }>
  weekly_report: string
  cluster_meta: Array<{ id: string; name: string; color: string }>
}
