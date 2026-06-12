<template>
  <div class="bg-card border border-[var(--border)] rounded-xl p-4 space-y-3">
    <div class="text-faint text-xs uppercase tracking-wider">Tensões abertas</div>

    <div v-if="!tensions.length" class="text-muted text-sm">
      Nenhuma tensão aberta — seu pensamento está coerente.
    </div>

    <div v-for="(t, i) in tensions" :key="i" class="bg-bg2 border border-[var(--border)] rounded-lg p-3 space-y-1">
      <div class="text-ink text-sm flex items-center gap-2 flex-wrap">
        <span>{{ t.a.title || 'Sem título' }}</span>
        <span class="text-rose-400">↔</span>
        <span>{{ t.b.title || 'Sem título' }}</span>
      </div>
      <div class="text-muted text-sm font-serif">{{ t.explanation }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Note } from '~/types'

defineProps<{
  tensions: Array<{ a: Note; b: Note; explanation: string }>
}>()
</script>
