<template>
  <div class="flex min-h-screen bg-bg text-ink font-sans">
    <AppSidebar v-if="showSidebar" />
    <main class="flex-1 min-w-0" :class="showSidebar ? 'relative h-screen overflow-hidden' : ''">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
// Landing + login render full-bleed without the sidebar
const showSidebar = computed(() => !['/', '/login'].includes(route.path))
</script>
