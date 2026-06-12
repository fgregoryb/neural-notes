<template>
  <Transition name="fade">
    <div v-if="visible" class="absolute inset-0 z-30 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div class="bg-neural-900/90 border border-white/10 rounded-2xl p-8 w-80 text-center space-y-5 shadow-2xl">
        <div class="flex justify-center">
          <div class="w-10 h-10 border-2 border-neural-500 border-t-transparent rounded-full animate-spin" />
        </div>
        <div class="text-white text-sm font-medium">{{ steps[stepIndex] }}</div>
        <div class="h-1.5 bg-white/10 rounded-full overflow-hidden">
          <div class="h-full bg-gradient-to-r from-neural-500 to-purple-500 rounded-full transition-all duration-500"
               :style="{ width: progress + '%' }" />
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
const props = defineProps<{ visible: boolean; noteCount: number }>()

const steps = computed(() => [
  `Lendo ${props.noteCount} notas…`,
  'Pontuando pares candidatos…',
  'Detectando tensões e nomeando clusters…',
])
const stepIndex = ref(0)
const progress = ref(8)
let timer: ReturnType<typeof setInterval> | null = null

function start() {
  stepIndex.value = 0
  progress.value = 8
  timer = setInterval(() => {
    if (stepIndex.value < steps.value.length - 1) stepIndex.value++
    progress.value = Math.min(90, progress.value + 28)
  }, 1100)
}
function stop() {
  if (timer) { clearInterval(timer); timer = null }
}
watch(() => props.visible, (v) => { if (v) start(); else stop() })
onUnmounted(stop)
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
