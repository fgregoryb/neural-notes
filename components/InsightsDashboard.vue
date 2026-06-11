<template>
  <div class="p-6 space-y-6 overflow-y-auto h-full">
    <h2 class="text-white font-semibold text-lg">📊 Insights do Seu Pensamento</h2>

    <div v-if="loading" class="text-neural-500 text-sm">Carregando insights...</div>

    <template v-else-if="data">
      <!-- Stats grid -->
      <div class="grid grid-cols-2 gap-4">
        <div class="bg-white/5 border border-white/10 rounded-xl p-4">
          <div class="text-3xl font-bold text-white">{{ data.total_notes }}</div>
          <div class="text-neural-400 text-sm mt-1">Notas no total</div>
        </div>
        <div class="bg-white/5 border border-white/10 rounded-xl p-4">
          <div class="text-3xl font-bold text-white">{{ data.total_connections }}</div>
          <div class="text-neural-400 text-sm mt-1">Conexões descobertas</div>
        </div>
        <div class="bg-white/5 border border-white/10 rounded-xl p-4">
          <div class="text-3xl font-bold text-amber-400">{{ data.notes_this_week }}</div>
          <div class="text-neural-400 text-sm mt-1">Notas esta semana</div>
        </div>
        <div class="bg-white/5 border border-white/10 rounded-xl p-4">
          <div class="text-3xl font-bold text-red-400">{{ data.orphaned_notes.length }}</div>
          <div class="text-neural-400 text-sm mt-1">Notas órfãs</div>
        </div>
      </div>

      <!-- Most connected note -->
      <div v-if="data.most_connected_note" class="bg-neural-600/20 border border-neural-600/30 rounded-xl p-4">
        <div class="text-xs text-neural-500 uppercase tracking-wider mb-2">Hub do Seu Conhecimento</div>
        <div class="text-white font-medium">{{ data.most_connected_note.title }}</div>
        <div class="text-neural-400 text-xs mt-1 line-clamp-2">{{ data.most_connected_note.content }}</div>
      </div>

      <!-- Orphaned notes -->
      <div v-if="data.orphaned_notes.length" class="space-y-2">
        <div class="text-xs text-neural-500 uppercase tracking-wider">Ideias Isoladas (expandir)</div>
        <div
          v-for="note in data.orphaned_notes.slice(0, 5)"
          :key="note.id"
          class="bg-white/5 border border-white/5 rounded-lg p-3 text-sm text-neural-400"
        >
          {{ note.title || note.content.slice(0, 60) }}
        </div>
      </div>
    </template>

    <div v-else class="text-neural-600 text-sm">Não foi possível carregar os insights.</div>
  </div>
</template>

<script setup lang="ts">
const auth = useAuth()
const data = ref<Awaited<ReturnType<typeof fetchInsights>> | null>(null)
const loading = ref(true)

async function fetchInsights() {
  // Identity is derived server-side from the session token
  return await $fetch('/api/insights', { headers: await useAuthHeaders() })
}

onMounted(async () => {
  if (!auth.user.value) { loading.value = false; return }
  try {
    data.value = await fetchInsights()
  } catch {
    data.value = null
  } finally {
    loading.value = false
  }
})
</script>
