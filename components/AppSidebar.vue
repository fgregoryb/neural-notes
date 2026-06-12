<template>
  <div class="sidebar">
    <!-- Brand -->
    <div style="display: flex; gap: 10px; align-items: center; padding: 2px 8px;">
      <div class="logo">
        <span class="eye1" />
        <span class="eye2" />
        <span class="eye3" />
      </div>
      <div>
        <div style="font-size: 14px; font-weight: 650; letter-spacing: -0.01em;">Neural Notes</div>
        <div style="font-size: 10.5px; color: var(--faint); margin-top: 1px;">your second brain</div>
      </div>
    </div>

    <!-- Nav -->
    <nav style="margin-top: 24px; display: flex; flex-direction: column; gap: 2px;">
      <NuxtLink to="/brain" class="nav" :class="{ active: isActive('/brain') }">
        <svg width="15" height="15" viewBox="0 0 16 16" style="flex-shrink: 0;"><circle cx="4" cy="5" r="2.1" fill="currentColor" /><circle cx="12.2" cy="3.8" r="1.6" fill="currentColor" /><circle cx="9.5" cy="12" r="1.9" fill="currentColor" /><path d="M5.6 6.6 L8.6 10.4 M6.1 4.6 L10.6 4 M11.7 5.3 L10 10.3" stroke="currentColor" stroke-width="1.1" fill="none" /></svg>
        Your Brain
      </NuxtLink>
      <NuxtLink to="/dashboard" class="nav" :class="{ active: isActive('/dashboard') }">
        <svg width="15" height="15" viewBox="0 0 16 16" style="flex-shrink: 0;"><path d="M2.5 3.5 H13.5 M2.5 8 H13.5 M2.5 12.5 H9.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" fill="none" /></svg>
        Notes
      </NuxtLink>
      <NuxtLink to="/insights" class="nav" :class="{ active: isActive('/insights') }">
        <svg width="15" height="15" viewBox="0 0 16 16" style="flex-shrink: 0;"><rect x="2" y="8" width="2.8" height="6" rx="1" fill="currentColor" /><rect x="6.6" y="4" width="2.8" height="10" rx="1" fill="currentColor" /><rect x="11.2" y="6.5" width="2.8" height="7.5" rx="1" fill="currentColor" /></svg>
        Insights
      </NuxtLink>
    </nav>

    <div style="flex: 1;" />

    <!-- Theme toggle -->
    <button class="theme-toggle" @click="theme.toggle()">
      <span class="amber-dot" />
      {{ theme.theme.value === 'dark' ? 'Switch to light' : 'Switch to dark' }}
    </button>

    <!-- User block -->
    <div style="display: flex; align-items: center; gap: 9px; padding: 10px 8px 2px; margin-top: 8px; border-top: 1px solid var(--border);">
      <div class="avatar">G</div>
      <div>
        <div style="font-size: 12px; font-weight: 600;">Gregory Rodrigues</div>
        <div style="font-size: 10.5px; color: var(--faint);">{{ noteCount }} notes captured</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const theme = useTheme()
const notes = useNotes()
const route = useRoute()

const noteCount = computed(() => notes.notes.value.length)
function isActive(to: string) { return route.path === to }
</script>

<style scoped>
.sidebar {
  width: 224px;
  flex-shrink: 0;
  height: 100vh;
  position: sticky;
  top: 0;
  border-right: 1px solid var(--border);
  background: var(--bg2);
  display: flex;
  flex-direction: column;
  padding: 18px 12px 16px;
  color: var(--text);
}
.logo {
  width: 30px;
  height: 30px;
  border-radius: 10px;
  background: radial-gradient(circle at 30% 28%, #8b93ff, #5b48d6 75%);
  box-shadow: 0 4px 16px rgba(99, 102, 241, 0.45);
  position: relative;
  flex-shrink: 0;
}
.eye1 { position: absolute; left: 8px; top: 9px; width: 5px; height: 5px; border-radius: 99px; background: rgba(255, 255, 255, 0.95); }
.eye2 { position: absolute; right: 7px; bottom: 8px; width: 4px; height: 4px; border-radius: 99px; background: rgba(255, 255, 255, 0.75); }
.eye3 { position: absolute; right: 8px; top: 7px; width: 3px; height: 3px; border-radius: 99px; background: rgba(255, 255, 255, 0.55); }
.nav {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 10px;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 560;
  text-decoration: none;
  color: var(--muted);
  background: transparent;
  transition: background 0.15s, color 0.15s;
}
.nav:hover { color: var(--text); }
.nav.active { background: var(--hov); color: var(--text); }
.theme-toggle {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 8px 10px;
  border-radius: 10px;
  border: 1px solid var(--border);
  cursor: pointer;
  font-size: 12px;
  font-weight: 550;
  font-family: inherit;
  background: transparent;
  color: var(--muted);
}
.amber-dot { width: 9px; height: 9px; border-radius: 99px; background: var(--amber); box-shadow: 0 0 8px var(--amber); }
.avatar {
  width: 26px;
  height: 26px;
  border-radius: 99px;
  background: var(--hov);
  border: 1px solid var(--border2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 650;
  color: var(--accent);
}
</style>
