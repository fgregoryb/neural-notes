export const SYNAPSE = [
  '#7c83ff', '#a78bfa', '#c084fc', '#fbbf24',
  '#60a5fa', '#f472b6', '#22d3ee', '#2dd4bf',
] as const

// Darken ~26% for light mode (multiply channels)
export function darken(hex: string, amount = 0.26): string {
  const n = parseInt(hex.slice(1), 16)
  const r = Math.round(((n >> 16) & 255) * (1 - amount))
  const g = Math.round(((n >> 8) & 255) * (1 - amount))
  const b = Math.round((n & 255) * (1 - amount))
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`
}
