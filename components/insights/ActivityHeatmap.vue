<template>
  <div class="bg-card border border-[var(--border)] rounded-xl p-4">
    <div class="text-faint text-xs uppercase tracking-wider mb-3">Atividade (26 semanas)</div>
    <div class="overflow-x-auto">
      <div class="flex gap-[3px]">
        <div v-for="(week, wi) in data" :key="wi" class="flex flex-col gap-[3px]">
          <div
            v-for="(count, di) in week"
            :key="di"
            class="w-[11px] h-[11px] rounded-sm"
            :style="cellStyle(count)"
            :title="`${count} nota(s)`"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ data: number[][] }>()

function cellStyle(count: number): Record<string, string> {
  if (count <= 0) return { background: 'var(--hov)' }
  const opacity = count >= 4 ? 1 : [0.25, 0.5, 0.75][count - 1] ?? 1
  return { background: 'var(--accent)', opacity: String(opacity) }
}
</script>
