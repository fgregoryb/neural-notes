<template>
  <div class="p-6 max-w-4xl mx-auto space-y-6">
    <h1 class="text-ink text-xl font-semibold">📊 Insights do seu pensamento</h1>
    <div v-if="pending" class="text-muted text-sm">Carregando insights…</div>
    <template v-else-if="data">
      <StatCards :total-notes="data.total_notes" :total-connections="data.total_connections"
        :total-themes="data.total_themes" :streak="data.writing_streak" />
      <div v-if="data.most_connected_note" class="bg-card border border-[var(--border)] rounded-xl p-4">
        <div class="text-faint text-xs uppercase tracking-wider mb-1">Hub do seu conhecimento</div>
        <div class="text-ink font-medium">{{ data.most_connected_note.title || 'Sem título' }}</div>
        <div class="text-muted text-xs mt-1">{{ data.most_connected_note.connection_count }} conexões</div>
      </div>
      <ActivityHeatmap :data="data.heatmap" />
      <EvolutionBars :data="data.evolution" :clusters="data.cluster_meta" />
      <OpenTensions :tensions="data.tensions" />
      <WeeklyReflection :report="data.weekly_report" />
      <div v-if="data.orphaned_notes.length" class="bg-card border border-[var(--border)] rounded-xl p-4 space-y-2">
        <div class="text-faint text-xs uppercase tracking-wider">Ideias isoladas</div>
        <div v-for="n in data.orphaned_notes.slice(0,5)" :key="n.id" class="text-muted text-sm">{{ n.title || n.content.slice(0,60) }}</div>
      </div>
    </template>
    <div v-else class="text-faint text-sm">Não foi possível carregar os insights.</div>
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
</script>
