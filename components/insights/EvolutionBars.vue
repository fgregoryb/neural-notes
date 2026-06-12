<template>
  <div class="bg-card border border-[var(--border)] rounded-xl p-4">
    <div class="text-faint text-xs uppercase tracking-wider mb-3">Evolução do pensamento</div>

    <div class="flex items-end justify-between gap-2 h-40">
      <div v-for="bucket in data" :key="bucket.month" class="flex-1 flex flex-col items-center gap-1 h-full justify-end">
        <div class="w-full max-w-[40px] flex flex-col-reverse rounded-sm overflow-hidden" :style="{ height: barHeight(bucket) }">
          <div
            v-for="seg in segments(bucket)"
            :key="seg.id"
            :style="{ height: seg.pct + '%', background: seg.color }"
            :title="`${seg.name}: ${seg.count}`"
          />
        </div>
        <div class="text-faint text-[10px]">{{ monthLabel(bucket.month) }}</div>
      </div>
    </div>

    <div v-if="clusters.length" class="flex flex-wrap gap-x-3 gap-y-1 mt-3">
      <div v-for="c in clusters" :key="c.id" class="flex items-center gap-1.5 text-muted text-[11px]">
        <span class="w-2 h-2 rounded-full" :style="{ background: c.color }" />{{ c.name }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  data: Array<{ month: string; byCluster: Record<string, number> }>
  clusters: Array<{ id: string; name: string; color: string }>
}>()

const colorById = computed(() => new Map(props.clusters.map(c => [c.id, c.color])))
const nameById = computed(() => new Map(props.clusters.map(c => [c.id, c.name])))

const maxTotal = computed(() => {
  let max = 0
  for (const b of props.data) {
    const total = Object.values(b.byCluster).reduce((a, n) => a + n, 0)
    if (total > max) max = total
  }
  return max
})

function barHeight(bucket: { byCluster: Record<string, number> }): string {
  if (maxTotal.value === 0) return '0%'
  const total = Object.values(bucket.byCluster).reduce((a, n) => a + n, 0)
  return `${(total / maxTotal.value) * 100}%`
}

function segments(bucket: { byCluster: Record<string, number> }) {
  const total = Object.values(bucket.byCluster).reduce((a, n) => a + n, 0)
  if (total === 0) return []
  return Object.entries(bucket.byCluster).map(([id, count]) => ({
    id,
    count,
    name: nameById.value.get(id) ?? 'Sem tema',
    color: colorById.value.get(id) ?? 'var(--faint)',
    pct: (count / total) * 100,
  }))
}

function monthLabel(month: string): string {
  const [y, m] = month.split('-')
  return `${m}/${y!.slice(2)}`
}
</script>
