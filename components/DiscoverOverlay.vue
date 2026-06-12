<template>
  <Transition name="fade">
    <div v-if="visible" class="overlay">
      <div class="modal">
        <div class="spinner" />
        <div style="font-weight: 650; font-size: 15px; margin-top: 16px;">Discovering connections</div>
        <div style="margin-top: 6px; font-size: 12.5px; color: var(--muted); min-height: 18px;">{{ steps[stepIndex] }}</div>
        <div class="track">
          <div class="fill" :style="{ width: progress + '%' }" />
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
const props = defineProps<{ visible: boolean; noteCount: number }>()

const steps = computed(() => [
  `Reading ${props.noteCount} notes…`,
  'Embedding changed notes…',
  'Scoring candidate pairs…',
  'Detecting tensions and naming clusters…',
])
const stepIndex = ref(0)
const progress = ref(8)
let timer: ReturnType<typeof setInterval> | null = null

function start() {
  stepIndex.value = 0
  progress.value = 8
  timer = setInterval(() => {
    if (stepIndex.value < steps.value.length - 1) stepIndex.value++
    progress.value = Math.min(92, progress.value + 22)
  }, 1100)
}
function stop() {
  if (timer) { clearInterval(timer); timer = null }
}
watch(() => props.visible, (v) => { if (v) start(); else stop() })
onUnmounted(stop)
</script>

<style scoped>
.overlay {
  position: absolute;
  inset: 0;
  z-index: 8;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(5, 6, 14, 0.32);
  backdrop-filter: blur(3px);
}
.modal {
  background: var(--glass);
  border: 1px solid var(--border2);
  backdrop-filter: blur(24px);
  border-radius: 18px;
  padding: 30px 38px;
  text-align: center;
  min-width: 360px;
  box-shadow: var(--shadow);
  color: var(--text);
  animation: nnFadeUp 0.3s ease;
}
.spinner {
  width: 34px;
  height: 34px;
  margin: 0 auto;
  border-radius: 99px;
  border: 3px solid var(--heat0);
  border-top-color: var(--amber);
  animation: nnSpin 0.9s linear infinite;
}
.track { margin-top: 16px; height: 5px; border-radius: 5px; background: var(--heat0); overflow: hidden; }
.fill { height: 100%; border-radius: 5px; background: var(--amber); transition: width 0.7s cubic-bezier(0.22, 1, 0.36, 1); }
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
