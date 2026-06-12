<template>
  <div class="insights-scroll">
    <div class="insights-wrap">
      <div style="font-size: 22px; font-weight: 650; letter-spacing: -0.02em;">Insights</div>
      <div style="margin-top: 5px; font-size: 13px; color: var(--muted);">What your second brain noticed about your thinking</div>

      <div v-if="pending" style="margin-top: 40px; color: var(--muted); font-size: 13px;">Loading insights…</div>

      <template v-else-if="data">
        <!-- Stat cards -->
        <div class="stat-grid">
          <div class="card stat">
            <div class="stat-num">{{ data.total_notes }}</div>
            <div class="stat-label">notes captured</div>
          </div>
          <div class="card stat">
            <div class="stat-num" style="color: var(--accent);">{{ data.total_connections }}</div>
            <div class="stat-label">connections discovered</div>
          </div>
          <div class="card stat">
            <div class="stat-num">{{ data.total_themes }}</div>
            <div class="stat-label">emergent themes</div>
          </div>
          <div class="card stat">
            <div class="stat-num" style="color: var(--amber);">{{ data.writing_streak }}</div>
            <div class="stat-label">day writing streak</div>
          </div>
        </div>

        <!-- Writing activity heatmap -->
        <div class="card" style="padding: 20px 22px; margin-top: 14px;">
          <div style="font-size: 13px; font-weight: 650;">Writing activity</div>
          <div style="font-size: 11.5px; color: var(--faint); margin-top: 2px;">last 26 weeks</div>
          <div class="heatmap">
            <div v-for="(cell, i) in heatCells" :key="i" class="heat-cell"
              :style="{ background: cell.count > 0 ? 'var(--accent)' : 'var(--heat0)', opacity: cell.opacity }" />
          </div>
        </div>

        <!-- 2x2 grid -->
        <div class="grid-2">
          <!-- Most connected note -->
          <div class="card" style="padding: 20px 22px;">
            <div class="kicker">Most connected note</div>
            <div v-if="data.most_connected_note" style="margin-top: 10px; font-size: 17px; font-weight: 650; color: var(--accent); letter-spacing: -0.01em; line-height: 1.3;">
              {{ data.most_connected_note.title || 'Untitled thought' }}
            </div>
            <div v-if="data.most_connected_note" style="margin-top: 8px; font-size: 12.5px; color: var(--muted); line-height: 1.55;">
              The hub of your knowledge graph — your thinking keeps routing through this idea.
            </div>
            <div v-if="data.most_connected_note" style="display: flex; align-items: center; gap: 8px; margin-top: 12px;">
              <div class="bar-track"><div class="bar-fill" :style="{ width: hubPct + '%', background: 'var(--accent)' }" /></div>
              <span style="font-size: 11px; color: var(--faint);">{{ data.most_connected_note.connection_count }} links</span>
            </div>
            <div v-else style="margin-top: 10px; font-size: 12.5px; color: var(--muted);">No connections discovered yet.</div>
          </div>

          <!-- Orphan ideas -->
          <div class="card" style="padding: 20px 22px;">
            <div class="kicker">Orphan ideas</div>
            <div style="font-size: 12px; color: var(--muted); margin-top: 6px;">Notes with no connections yet — expand them, or let the next analysis find their place.</div>
            <div v-for="o in data.orphaned_notes.slice(0, 5)" :key="o.id" class="orphan-row">
              <span class="orphan-dot" />
              <span class="orphan-title">{{ o.title || o.content.slice(0, 50) }}</span>
              <span style="font-size: 10.5px; color: var(--faint); flex-shrink: 0;">{{ shortDate(o.created_at) }}</span>
            </div>
            <div v-if="!data.orphaned_notes.length" style="font-size: 12px; color: var(--faint); margin-top: 10px;">No orphan ideas — everything is connected.</div>
          </div>

          <!-- Evolution of thought -->
          <div class="card" style="padding: 20px 22px;">
            <div class="kicker">Evolution of thought</div>
            <div style="font-size: 12px; color: var(--muted); margin-top: 6px;">Where your attention went, month by month.</div>
            <div style="margin-top: 12px; display: flex; flex-direction: column; gap: 8px;">
              <div v-for="m in evolutionRows" :key="m.label" style="display: flex; align-items: center; gap: 10px;">
                <span style="width: 30px; font-size: 10.5px; color: var(--faint); flex-shrink: 0;">{{ m.label }}</span>
                <div class="evo-track">
                  <div v-for="(s, si) in m.segs" :key="si" :style="{ height: '100%', background: s.color, width: s.pct + '%' }" />
                </div>
                <span style="width: 20px; font-size: 10.5px; color: var(--faint); text-align: right; flex-shrink: 0; font-variant-numeric: tabular-nums;">{{ m.total }}</span>
              </div>
            </div>
          </div>

          <!-- Open tensions -->
          <div class="card" style="padding: 20px 22px;">
            <div class="kicker" style="color: #fb7185;">Open tensions</div>
            <div style="font-size: 12px; color: var(--muted); margin-top: 6px;">Places where your notes disagree with each other.</div>
            <div v-for="(t, ti) in data.tensions" :key="ti" class="tension-row">
              <div style="font-size: 12.5px; font-weight: 600; color: var(--text); line-height: 1.4;">
                {{ t.a.title || 'Untitled' }} <span style="color: #fb7185;">↔</span> {{ t.b.title || 'Untitled' }}
              </div>
              <div class="tension-why">{{ t.explanation }}</div>
            </div>
            <div v-if="!data.tensions.length" style="font-size: 12px; color: var(--faint); margin-top: 10px;">No open tensions — your thinking is coherent.</div>
          </div>
        </div>

        <!-- Weekly reflection -->
        <div class="card" style="padding: 24px 28px; margin-top: 14px;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <span style="width: 7px; height: 7px; border-radius: 99px; background: var(--amber); box-shadow: 0 0 8px var(--amber);" />
            <div class="kicker">Weekly reflection · generated by AI</div>
          </div>
          <p v-for="(para, pi) in weeklyParagraphs" :key="pi"
            style="margin-top: 12px; margin-bottom: 0; font-family: 'Lora', serif; font-size: 15px; line-height: 1.8; color: var(--text); max-width: 760px;">
            {{ para }}
          </p>
        </div>
      </template>

      <div v-else style="margin-top: 40px; color: var(--faint); font-size: 13px;">Could not load insights.</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Insight } from '~/types'
definePageMeta({ middleware: 'auth' })

const data = ref<Insight | null>(null)
const pending = ref(true)

onMounted(async () => {
  try {
    data.value = await $fetch('/api/insights', { headers: await useAuthHeaders() }) as Insight
  } catch {
    data.value = null
  } finally {
    pending.value = false
  }
})

// Heatmap: prototype fills 7 rows × N columns (grid-auto-flow: column), so emit
// cells week-by-week, day-by-day. opacity ramps 0.3 → 1 for counts 1..4+.
const heatCells = computed(() => {
  const grid = data.value?.heatmap ?? []
  const cells: Array<{ count: number; opacity: number }> = []
  const op = (c: number) => (c <= 0 ? 1 : c === 1 ? 0.3 : c === 2 ? 0.55 : c === 3 ? 0.8 : 1)
  for (const week of grid) {
    for (let d = 0; d < 7; d++) {
      const count = week[d] ?? 0
      cells.push({ count, opacity: op(count) })
    }
  }
  return cells
})

const hubPct = computed(() => {
  const deg = data.value?.most_connected_note?.connection_count ?? 0
  return Math.min(100, Math.max(8, deg * 9))
})

// Evolution: scale segment widths against the global monthly max so bars vary.
const evolutionRows = computed(() => {
  const ev = data.value?.evolution ?? []
  const meta = data.value?.cluster_meta ?? []
  const colorOf = new Map(meta.map(c => [c.id, c.color]))
  const totals = ev.map(m => Object.values(m.byCluster).reduce((a, b) => a + b, 0))
  const max = Math.max(1, ...totals)
  return ev.map((m, i) => {
    const segs = Object.entries(m.byCluster)
      .filter(([, n]) => n > 0)
      .map(([cid, n]) => ({ color: colorOf.get(cid) ?? '#4b5563', pct: (n / max) * 100 }))
    return { label: monthLabel(m.month), total: totals[i] ?? 0, segs }
  })
})

const weeklyParagraphs = computed(() =>
  (data.value?.weekly_report ?? '').split(/\n{2,}|\n/).map(s => s.trim()).filter(Boolean),
)

function monthLabel(ym: string) {
  const m = Number(ym.slice(5, 7)) - 1
  return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m] ?? ym
}
function shortDate(iso: string) {
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(new Date(iso))
}
</script>

<style scoped>
.insights-scroll { position: absolute; inset: 0; overflow-y: auto; color: var(--text); }
.insights-wrap { max-width: 1040px; margin: 0 auto; padding: 34px 40px 64px; }
.card { background: var(--card); border: 1px solid var(--border); border-radius: 16px; }
.stat-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-top: 24px; }
.stat { border-radius: 14px; padding: 16px 18px; }
.stat-num { font-size: 24px; font-weight: 650; font-variant-numeric: tabular-nums; }
.stat-label { font-size: 11.5px; color: var(--muted); margin-top: 3px; }
.heatmap {
  display: grid;
  grid-template-rows: repeat(7, 11px);
  grid-auto-flow: column;
  grid-auto-columns: 11px;
  gap: 3px;
  margin-top: 14px;
  overflow-x: auto;
  padding-bottom: 4px;
}
.heat-cell { width: 11px; height: 11px; border-radius: 3px; }
.grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 14px; }
.kicker { font-size: 11px; text-transform: uppercase; letter-spacing: 0.09em; font-weight: 700; color: var(--faint); }
.bar-track { flex: 1; height: 5px; border-radius: 5px; background: var(--heat0); overflow: hidden; }
.bar-fill { height: 100%; border-radius: 5px; }
.orphan-row { display: flex; align-items: center; gap: 9px; padding: 8px 0; border-bottom: 1px solid var(--border); }
.orphan-dot { width: 6px; height: 6px; border-radius: 99px; border: 1.5px solid var(--faint); flex-shrink: 0; }
.orphan-title { font-size: 12.5px; font-weight: 600; color: var(--text); flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.evo-track { flex: 1; display: flex; height: 10px; border-radius: 6px; overflow: hidden; background: var(--heat0); }
.tension-row { padding: 10px 0; border-bottom: 1px solid var(--border); }
.tension-why { margin-top: 5px; font-size: 11.5px; color: var(--muted); line-height: 1.5; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
</style>
