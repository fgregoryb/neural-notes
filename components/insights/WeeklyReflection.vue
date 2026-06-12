<template>
  <div class="bg-card border border-[var(--border)] rounded-xl p-4 space-y-2">
    <div class="text-faint text-xs uppercase tracking-wider">Reflexão da semana · gerada por IA</div>
    <p class="text-ink font-serif text-[15px] leading-[1.7]">{{ report }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{ report: string }>()
</script>
