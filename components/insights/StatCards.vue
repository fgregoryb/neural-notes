<template>
  <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
    <div
      v-for="stat in stats"
      :key="stat.label"
      class="bg-card border border-[var(--border)] rounded-xl p-4"
    >
      <div class="text-faint text-xs uppercase tracking-wider">{{ stat.label }}</div>
      <div class="text-ink text-3xl font-semibold mt-1">
        {{ stat.value }}<span v-if="stat.suffix" class="text-muted text-base font-normal ml-1">{{ stat.suffix }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  totalNotes: number
  totalConnections: number
  totalThemes: number
  streak: number
}>()

const stats = computed(() => [
  { label: 'Notas', value: props.totalNotes, suffix: '' },
  { label: 'Conexões', value: props.totalConnections, suffix: '' },
  { label: 'Temas', value: props.totalThemes, suffix: '' },
  { label: 'Sequência', value: props.streak, suffix: 'dias' },
])
</script>
