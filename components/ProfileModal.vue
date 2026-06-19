<template>
  <Teleport to="body">
  <Transition name="fade">
    <div v-if="open" class="overlay" @click.self="$emit('close')">
      <div class="modal">
        <div class="head">
          <div style="font-weight: 650; font-size: 15px;">Your profile</div>
          <button class="close" aria-label="Close" @click="$emit('close')">×</button>
        </div>

        <div class="avatar-row">
          <div class="avatar-big">
            <img v-if="localAvatar" :src="localAvatar" alt="" />
            <span v-else>{{ initial }}</span>
          </div>
          <div>
            <button class="btn-ghost" @click="fileInput?.click()">Change photo</button>
            <input ref="fileInput" type="file" accept="image/*" hidden @change="onFileChange" />
            <p style="font-size: 11px; color: var(--faint); margin: 6px 0 0;">JPG or PNG, resized automatically.</p>
          </div>
        </div>

        <label class="field-label">Display name</label>
        <input v-model="localName" placeholder="Your name" class="name-input" />

        <p v-if="error" class="err">{{ error }}</p>

        <div class="actions">
          <button class="btn-ghost" @click="$emit('close')">Cancel</button>
          <button class="btn-save" :disabled="saving" @click="save">{{ saving ? 'Saving…' : 'Save' }}</button>
        </div>
      </div>
    </div>
  </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import type { Profile } from '~/types'

const props = defineProps<{ open: boolean; profile: Profile | null; fallbackName: string }>()
const emit = defineEmits<{ close: []; saved: [] }>()

const profileComposable = useProfile()

const localName = ref('')
const localAvatar = ref('')
const fileInput = ref<HTMLInputElement | null>(null)
const saving = ref(false)
const error = ref('')

watch(() => props.open, (isOpen) => {
  if (!isOpen) return
  localName.value = props.profile?.display_name || props.fallbackName
  localAvatar.value = props.profile?.avatar_url || ''
  error.value = ''
})

const initial = computed(() => (localName.value.trim()[0] || '?').toUpperCase())

function onFileChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = () => {
    const img = new Image()
    img.onload = () => {
      const size = 160
      const canvas = document.createElement('canvas')
      canvas.width = size
      canvas.height = size
      const ctx = canvas.getContext('2d')!
      const scale = Math.max(size / img.width, size / img.height)
      const w = img.width * scale
      const h = img.height * scale
      ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h)
      localAvatar.value = canvas.toDataURL('image/jpeg', 0.85)
    }
    img.src = reader.result as string
  }
  reader.readAsDataURL(file)
}

async function save() {
  saving.value = true
  error.value = ''
  const result = await profileComposable.saveProfile({
    display_name: localName.value.trim(),
    avatar_url: localAvatar.value,
  })
  saving.value = false
  if (!result) { error.value = profileComposable.error.value ?? 'Could not save profile'; return }
  emit('saved')
  emit('close')
}
</script>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(5, 6, 14, 0.4);
  backdrop-filter: blur(3px);
}
.modal {
  background: var(--glass);
  border: 1px solid var(--border2);
  backdrop-filter: blur(24px);
  border-radius: 18px;
  padding: 22px 26px 26px;
  min-width: 320px;
  box-shadow: var(--shadow);
  color: var(--text);
  animation: nnFadeUp 0.3s ease;
}
.head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px; }
.close {
  width: 28px;
  height: 28px;
  border-radius: 9px;
  border: 1px solid var(--border);
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  font-size: 15px;
  line-height: 1;
}
.avatar-row { display: flex; align-items: center; gap: 16px; margin-bottom: 20px; }
.avatar-big {
  width: 64px;
  height: 64px;
  border-radius: 18px 7px 18px 7px;
  background: var(--hov);
  border: 1px solid var(--border2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  font-weight: 650;
  color: var(--accent);
  overflow: hidden;
  flex-shrink: 0;
}
.avatar-big img { width: 100%; height: 100%; object-fit: cover; }
.btn-ghost {
  padding: 7px 13px;
  border-radius: 9px;
  border: 1px solid var(--border2);
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  font-size: 12px;
  font-weight: 600;
  font-family: inherit;
}
.field-label { font-size: 11px; color: var(--faint); font-weight: 600; }
.name-input {
  width: 100%;
  margin-top: 6px;
  padding: 9px 12px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--input);
  font-size: 13px;
  color: var(--text);
  font-family: inherit;
  outline: none;
}
.err { color: #fb7185; font-size: 11.5px; margin: 10px 0 0; }
.actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 20px; }
.btn-save {
  padding: 8px 16px;
  border-radius: 9px;
  border: none;
  background: var(--accent-deep);
  color: #fff;
  cursor: pointer;
  font-size: 12px;
  font-weight: 650;
  font-family: inherit;
}
.btn-save:disabled { opacity: 0.6; }
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
