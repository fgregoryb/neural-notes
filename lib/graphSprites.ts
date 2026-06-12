// Pre-rendered radial glow per color+radius, cached so we don't rebuild gradients every frame.
const cache = new Map<string, HTMLCanvasElement>()

export function glowSprite(color: string, radius: number): HTMLCanvasElement {
  const key = `${color}@${Math.round(radius)}`
  const hit = cache.get(key)
  if (hit) return hit
  const size = Math.max(2, Math.ceil(radius * 6))
  const c = document.createElement('canvas')
  c.width = c.height = size
  const cx = c.getContext('2d')!
  const g = cx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, color)
  g.addColorStop(0.4, color + '66')
  g.addColorStop(1, color + '00')
  cx.fillStyle = g
  cx.fillRect(0, 0, size, size)
  cache.set(key, c)
  return c
}
