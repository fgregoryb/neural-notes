<template>
  <aside class="w-56 flex-shrink-0 flex flex-col bg-bg2 border-r border-[var(--border)] h-screen sticky top-0">
    <!-- Brand -->
    <div class="flex items-center gap-2.5 px-4 py-4">
      <div class="w-8 h-8 rounded-lg bg-accent-deep flex items-center justify-center">
        <svg width="16" height="16" viewBox="0 0 16 16"><circle cx="4" cy="4" r="1.6" fill="#fff"/><circle cx="12" cy="5" r="1.6" fill="#fff"/><circle cx="8" cy="12" r="1.6" fill="#fff"/><path d="M4 4 L12 5 L8 12 Z" stroke="#fff" stroke-width="0.8" fill="none" opacity="0.5"/></svg>
      </div>
      <div class="leading-tight">
        <div class="text-ink font-semibold text-sm">Neural Notes</div>
        <div class="text-faint text-[11px]">your second brain</div>
      </div>
    </div>

    <!-- Nav -->
    <nav class="flex-1 px-2 py-2 space-y-1">
      <NuxtLink v-for="item in nav" :key="item.to" :to="item.to"
        class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors text-muted hover:text-ink"
        :class="{ 'bg-[var(--hov)] text-ink': isActive(item.to) }">
        <span>{{ item.icon }}</span> {{ item.label }}
      </NuxtLink>
    </nav>

    <!-- Footer -->
    <div class="px-3 py-3 border-t border-[var(--border)] space-y-3">
      <button @click="theme.toggle()" class="flex items-center gap-2 text-xs text-muted hover:text-ink transition-colors">
        <span>{{ theme.theme.value === 'dark' ? '🌙' : '☀️' }}</span>
        {{ theme.theme.value === 'dark' ? 'Modo escuro' : 'Modo claro' }}
      </button>
      <div class="text-xs">
        <div class="text-ink font-medium">{{ userName }}</div>
        <div class="text-faint">{{ noteCount }} notas capturadas</div>
      </div>
      <button @click="auth.logout()" class="text-[11px] text-faint hover:text-muted transition-colors">Sair</button>
    </div>
  </aside>
</template>

<script setup lang="ts">
const auth = useAuth()
const theme = useTheme()
const notes = useNotes()
const route = useRoute()

const userName = 'Gregory Rodrigues'
const noteCount = computed(() => notes.notes.value.length)
const nav = [
  { to: '/brain', label: 'Seu Cérebro', icon: '🧠' },
  { to: '/dashboard', label: 'Notas', icon: '📝' },
  { to: '/insights', label: 'Insights', icon: '📊' },
]
function isActive(to: string) { return route.path === to }
</script>
