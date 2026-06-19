<template>
  <div class="settings-view">
    <div class="page-head">
      <h1 class="page-title">{{ displayName }}</h1>
      <p class="page-sub">Manage your profile and preferences.</p>
    </div>

    <div class="tab-bar">
      <button v-for="tab in tabs" :key="tab.id" class="tab" :class="{ active: activeTab === tab.id }" @click="activeTab = tab.id">
        {{ tab.label }}
      </button>
    </div>

    <!-- ── General ── -->
    <div v-if="activeTab === 'general'" class="tab-content">
      <section class="section">
        <h2 class="section-title">Basics</h2>

        <div class="field-row">
          <div class="field-meta"><span class="field-label">Photo</span></div>
          <div class="field-value">
            <div class="avatar-lg">
              <img v-if="localAvatar" :src="localAvatar" alt="" />
              <span v-else>{{ initial }}</span>
            </div>
          </div>
          <div class="field-action">
            <button class="btn-edit" @click="fileInput?.click()">Edit</button>
            <input ref="fileInput" type="file" accept="image/*" hidden @change="onFileChange" />
          </div>
        </div>
        <div class="divider" />

        <div class="field-row">
          <div class="field-meta"><span class="field-label">Display name</span></div>
          <div class="field-value">
            <span v-if="!editingName" class="field-text">{{ localName || '—' }}</span>
            <input v-else v-model="localName" class="inline-input" placeholder="Your name" @keydown.enter="saveName" @keydown.escape="cancelEditName" />
          </div>
          <div class="field-action">
            <button v-if="!editingName" class="btn-edit" @click="startEditName">Edit</button>
            <div v-else style="display:flex;gap:6px;">
              <button class="btn-edit" @click="saveName">Save</button>
              <button class="btn-cancel" @click="cancelEditName">Cancel</button>
            </div>
          </div>
        </div>
        <div class="divider" />

        <div class="field-row">
          <div class="field-meta"><span class="field-label">Email</span></div>
          <div class="field-value"><span class="field-text">{{ userEmail }}</span></div>
          <div class="field-action"><span class="badge-readonly">via login</span></div>
        </div>
        <div class="divider" />

        <div class="field-row">
          <div class="field-meta"><span class="field-label">Notes captured</span></div>
          <div class="field-value"><span class="field-text">{{ noteCount }}</span></div>
          <div class="field-action" />
        </div>
      </section>
    </div>

    <!-- ── Preferences ── -->
    <div v-if="activeTab === 'preferences'" class="tab-content">
      <section class="section">
        <h2 class="section-title">Appearance</h2>
        <div class="field-row">
          <div class="field-meta">
            <span class="field-label">Theme</span>
            <span class="field-hint">Dark or light mode across the app.</span>
          </div>
          <div class="field-value"><span class="field-text">{{ theme.theme.value === 'dark' ? 'Dark' : 'Light' }}</span></div>
          <div class="field-action">
            <button class="btn-edit" @click="theme.toggle()">
              Switch to {{ theme.theme.value === 'dark' ? 'light' : 'dark' }}
            </button>
          </div>
        </div>
        <div class="divider" />

        <div class="field-row">
          <div class="field-meta">
            <span class="field-label">Language</span>
            <span class="field-hint">Interface and AI response language.</span>
          </div>
          <div class="field-value">
            <select v-model="localLanguage" class="select-input" @change="saveLanguage">
              <option value="pt-br">Português (BR)</option>
              <option value="en">English</option>
              <option value="es">Español</option>
            </select>
          </div>
          <div class="field-action" />
        </div>
      </section>

      <section class="section" style="margin-top:24px;">
        <h2 class="section-title">Account</h2>
        <div class="field-row">
          <div class="field-meta">
            <span class="field-label">Sign out</span>
            <span class="field-hint">Sign back in any time via magic link.</span>
          </div>
          <div class="field-value" />
          <div class="field-action">
            <button class="btn-danger" @click="auth.logout()">Sign out</button>
          </div>
        </div>
      </section>
    </div>

    <!-- ── Integrations ── -->
    <div v-if="activeTab === 'integrations'" class="tab-content">
      <section class="section">
        <h2 class="section-title">AI Integration</h2>

        <div class="field-row ai-row">
          <div class="field-meta" style="flex: 0 0 220px;">
            <div style="display:flex;align-items:center;gap:9px;margin-bottom:6px;">
              <div class="claude-badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2L3 7v10l9 5 9-5V7z" fill="currentColor" opacity="0.9"/></svg>
              </div>
              <span class="field-label">Claude (Anthropic)</span>
            </div>
            <span class="field-hint">Your personal API key for AI analysis. Leave blank to use the shared key.</span>
          </div>
          <div class="field-value" style="flex:1;">
            <div class="key-input-row">
              <input
                v-model="localClaudeKey"
                :type="showKey ? 'text' : 'password'"
                class="inline-input"
                style="flex:1;"
                placeholder="sk-ant-api03-…"
                autocomplete="off"
              />
              <button class="btn-eye" @click="showKey = !showKey" :title="showKey ? 'Hide' : 'Show'">
                <svg v-if="showKey" width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="8" r="2" stroke="currentColor" stroke-width="1.4"/></svg>
                <svg v-else width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="8" r="2" stroke="currentColor" stroke-width="1.4"/><line x1="2" y1="2" x2="14" y2="14" stroke="currentColor" stroke-width="1.4"/></svg>
              </button>
            </div>
            <p v-if="keySaved" class="ok" style="margin-top:8px;">API key saved.</p>
            <p v-if="keyError" class="err" style="margin-top:8px;">{{ keyError }}</p>
          </div>
          <div class="field-action">
            <button class="btn-edit" :disabled="savingKey" @click="saveClaudeKey">
              {{ savingKey ? 'Saving…' : 'Save' }}
            </button>
          </div>
        </div>
        <div class="divider" />

        <div class="field-row">
          <div class="field-meta">
            <span class="field-label">Status</span>
          </div>
          <div class="field-value">
            <div v-if="localClaudeKey" class="status-connected">
              <span class="status-dot on" /> Connected — using your key
            </div>
            <div v-else class="status-connected">
              <span class="status-dot" /> Using shared key
            </div>
          </div>
          <div class="field-action" />
        </div>
      </section>
    </div>

    <p v-if="saveError" class="err global-msg">{{ saveError }}</p>
    <p v-if="saved" class="ok global-msg">Saved!</p>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

const auth = useAuth()
const profileComposable = useProfile()
const notes = useNotes()
const theme = useTheme()

const fileInput = ref<HTMLInputElement | null>(null)
const tabs = [
  { id: 'general', label: 'General' },
  { id: 'preferences', label: 'Preferences' },
  { id: 'integrations', label: 'Integrations' },
]
const activeTab = ref('general')
const editingName = ref(false)
const saved = ref(false)
const saveError = ref('')
const keySaved = ref(false)
const keyError = ref('')
const savingKey = ref(false)
const showKey = ref(false)

const localName = ref('')
const localAvatar = ref('')
const localLanguage = ref('pt-br')
const localClaudeKey = ref('')

const displayName = computed(() =>
  profileComposable.profile.value?.display_name || auth.user.value?.email?.split('@')[0] || 'You',
)
const userEmail = computed(() => auth.user.value?.email ?? '—')
const noteCount = computed(() => notes.notes.value.length)
const initial = computed(() => (displayName.value.trim()[0] || '?').toUpperCase())

onMounted(async () => {
  await notes.fetchNotes()
  await profileComposable.fetchProfile()
  const p = profileComposable.profile.value
  localName.value = p?.display_name ?? ''
  localAvatar.value = p?.avatar_url ?? ''
  localLanguage.value = p?.language ?? 'pt-br'
  localClaudeKey.value = p?.claude_api_key ?? ''
})

function startEditName() {
  localName.value = profileComposable.profile.value?.display_name ?? displayName.value
  editingName.value = true
}
function cancelEditName() {
  localName.value = profileComposable.profile.value?.display_name ?? ''
  editingName.value = false
}

async function saveName() {
  saveError.value = ''
  const result = await profileComposable.saveProfile({ display_name: localName.value.trim() })
  if (!result) { saveError.value = profileComposable.error.value ?? 'Could not save'; return }
  editingName.value = false
  saved.value = true; setTimeout(() => { saved.value = false }, 2500)
}

async function saveLanguage() {
  await profileComposable.saveProfile({ language: localLanguage.value })
}

async function saveClaudeKey() {
  savingKey.value = true; keyError.value = ''
  const result = await profileComposable.saveProfile({ claude_api_key: localClaudeKey.value.trim() })
  savingKey.value = false
  if (!result) { keyError.value = profileComposable.error.value ?? 'Could not save key'; return }
  keySaved.value = true; setTimeout(() => { keySaved.value = false }, 3000)
}

function onFileChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = () => {
    const img = new Image()
    img.onload = async () => {
      const size = 160
      const canvas = document.createElement('canvas')
      canvas.width = size; canvas.height = size
      const ctx = canvas.getContext('2d')!
      const scale = Math.max(size / img.width, size / img.height)
      const w = img.width * scale; const h = img.height * scale
      ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h)
      localAvatar.value = canvas.toDataURL('image/jpeg', 0.85)
      const result = await profileComposable.saveProfile({ avatar_url: localAvatar.value })
      if (!result) { saveError.value = profileComposable.error.value ?? 'Could not save photo'; return }
      saved.value = true; setTimeout(() => { saved.value = false }, 2500)
    }
    img.src = reader.result as string
  }
  reader.readAsDataURL(file)
}
</script>

<style scoped>
.settings-view { max-width: 780px; margin: 0 auto; padding: 40px 48px 80px; color: var(--text); }
.page-head { margin-bottom: 24px; }
.page-title { font-family: 'Space Grotesk', sans-serif; font-size: 26px; font-weight: 700; letter-spacing: -0.02em; }
.page-sub { font-size: 13px; color: var(--muted); margin-top: 4px; }
.tab-bar { display: flex; gap: 2px; border-bottom: 1px solid var(--border); margin-bottom: 32px; }
.tab {
  padding: 9px 16px; font-size: 13px; font-weight: 580; font-family: inherit;
  background: transparent; border: none; border-bottom: 2px solid transparent;
  margin-bottom: -1px; color: var(--muted); cursor: pointer;
  transition: color 0.12s, border-color 0.12s;
}
.tab:hover { color: var(--text); }
.tab.active { color: var(--text); border-bottom-color: var(--accent); }
.tab-content { animation: nnFadeUp 0.22s ease; }
.section { background: var(--card); border: 1px solid var(--border); border-radius: 16px; overflow: hidden; }
.section-title {
  font-size: 11.5px; font-weight: 650; letter-spacing: 0.07em;
  text-transform: uppercase; color: var(--faint); padding: 18px 24px 12px;
}
.field-row { display: flex; align-items: center; gap: 16px; padding: 16px 24px; min-height: 64px; }
.ai-row { align-items: flex-start; padding-top: 20px; padding-bottom: 20px; }
.field-meta { flex: 0 0 180px; }
.field-label { font-size: 13.5px; font-weight: 580; color: var(--text); display: block; }
.field-hint { font-size: 11.5px; color: var(--faint); margin-top: 3px; display: block; line-height: 1.5; }
.field-value { flex: 1; }
.field-text { font-size: 13.5px; color: var(--muted); }
.field-action { flex: 0 0 auto; }
.divider { height: 1px; background: var(--border); margin: 0 24px; }
.avatar-lg {
  width: 54px; height: 54px; border-radius: 14px 6px 14px 6px;
  background: var(--hov); border: 1px solid var(--border2);
  display: flex; align-items: center; justify-content: center;
  font-size: 20px; font-weight: 700; color: var(--accent); overflow: hidden;
}
.avatar-lg img { width: 100%; height: 100%; object-fit: cover; }
.btn-edit {
  padding: 7px 15px; border-radius: 9px; border: 1px solid var(--border2);
  background: transparent; color: var(--muted); cursor: pointer;
  font-size: 12px; font-weight: 600; font-family: inherit;
  transition: background 0.12s, color 0.12s;
}
.btn-edit:hover { background: var(--hov); color: var(--text); }
.btn-edit:disabled { opacity: 0.5; cursor: default; }
.btn-cancel {
  padding: 7px 15px; border-radius: 9px; border: 1px solid var(--border);
  background: transparent; color: var(--faint); cursor: pointer;
  font-size: 12px; font-weight: 600; font-family: inherit;
}
.btn-danger {
  padding: 7px 15px; border-radius: 9px; border: 1px solid rgba(251,113,133,0.35);
  background: transparent; color: #fb7185; cursor: pointer;
  font-size: 12px; font-weight: 600; font-family: inherit;
}
.inline-input {
  padding: 7px 11px; border-radius: 9px; border: 1px solid var(--border2);
  background: var(--input); font-size: 13.5px; color: var(--text);
  font-family: inherit; outline: none; width: 260px;
}
.select-input {
  padding: 7px 11px; border-radius: 9px; border: 1px solid var(--border2);
  background: var(--input); font-size: 13px; color: var(--text);
  font-family: inherit; outline: none; cursor: pointer;
}
.key-input-row { display: flex; align-items: center; gap: 8px; }
.btn-eye {
  padding: 7px 9px; border-radius: 9px; border: 1px solid var(--border2);
  background: transparent; color: var(--muted); cursor: pointer; line-height: 0;
}
.claude-badge {
  width: 24px; height: 24px; border-radius: 8px;
  background: linear-gradient(135deg, #d97706, #f59e0b);
  display: flex; align-items: center; justify-content: center; color: white;
  flex-shrink: 0;
}
.badge-readonly {
  font-size: 10.5px; font-weight: 600; color: var(--faint);
  background: var(--hov); border: 1px solid var(--border);
  border-radius: 6px; padding: 3px 8px;
}
.status-connected {
  display: flex; align-items: center; gap: 7px;
  font-size: 13px; color: var(--muted);
}
.status-dot {
  width: 7px; height: 7px; border-radius: 99px;
  background: var(--faint); flex-shrink: 0;
}
.status-dot.on { background: #34d399; box-shadow: 0 0 8px rgba(52,211,153,0.5); }
.global-msg { margin-top: 16px; font-size: 12px; }
.err { color: #fb7185; }
.ok { color: #34d399; }
</style>
