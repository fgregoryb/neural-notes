<template>
  <div class="sidebar">
    <!-- Brand -->
    <div style="display: flex; gap: 10px; align-items: center; padding: 2px 8px;">
      <img src="/logo-neural.png" class="logo" alt="Neural Notes logo" />
      <div>
        <div class="wordmark">Neural Notes</div>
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
      <NuxtLink to="/settings" class="nav" :class="{ active: isActive('/settings') }">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
        Settings
      </NuxtLink>
    </nav>

    <div style="flex: 1;" />

    <!-- User block -->
    <NuxtLink to="/settings" class="user-block">
      <div class="avatar">
        <img v-if="profile.profile.value?.avatar_url" :src="profile.profile.value.avatar_url" alt="" />
        <span v-else>{{ initial }}</span>
      </div>
      <div style="text-align: left;">
        <div style="font-size: 12px; font-weight: 600;">{{ displayName }}</div>
        <div style="font-size: 10.5px; color: var(--faint);">{{ noteCount }} notes captured</div>
      </div>
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
const notes = useNotes()
const auth = useAuth()
const profile = useProfile()
const route = useRoute()

const noteCount = computed(() => notes.notes.value.length)

const fallbackName = computed(() => auth.user.value?.email?.split('@')[0] ?? 'You')
const displayName = computed(() => profile.profile.value?.display_name || fallbackName.value)
const initial = computed(() => (displayName.value.trim()[0] || '?').toUpperCase())

function isActive(to: string) { return route.path === to }

onMounted(() => { profile.fetchProfile() })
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
  width: 36px;
  height: 36px;
  object-fit: contain;
  flex-shrink: 0;
}
.wordmark {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 15.5px;
  font-weight: 650;
  letter-spacing: -0.01em;
}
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
.user-block {
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  padding: 10px 8px 2px;
  margin-top: 8px;
  border-top: 1px solid var(--border);
  background: transparent;
  cursor: pointer;
  font-family: inherit;
  color: var(--text);
  text-decoration: none;
  transition: background 0.15s;
}
.user-block:hover { background: var(--hov); }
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
  overflow: hidden;
  flex-shrink: 0;
}
.avatar img { width: 100%; height: 100%; object-fit: cover; }
</style>
