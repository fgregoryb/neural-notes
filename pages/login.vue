<template>
  <div class="min-h-screen flex items-center justify-center bg-neural-950 p-4">
    <div class="w-full max-w-sm space-y-8">
      <div class="text-center">
        <div class="inline-flex items-center gap-2 mb-2">
          <div class="w-8 h-8 rounded-full bg-gradient-to-br from-neural-500 to-amber-500 flex items-center justify-center">
            <span class="text-white text-sm font-bold">N</span>
          </div>
          <span class="text-xl font-semibold text-white">Neural Notes</span>
        </div>
        <p class="text-neural-400 text-sm">Seu segundo cérebro conectado</p>
      </div>

      <div class="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 space-y-6">
        <div v-if="!sent" class="space-y-4">
          <h1 class="text-white font-semibold text-lg">Entrar</h1>
          <form @submit.prevent="handleLogin" class="space-y-4">
            <input
              v-model="email"
              type="email"
              required
              placeholder="seu@email.com"
              class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-neural-500 focus:outline-none focus:border-neural-500 transition-colors"
            />
            <button
              type="submit"
              :disabled="auth.loading.value"
              class="w-full bg-neural-600 hover:bg-neural-500 disabled:opacity-50 text-white font-medium rounded-lg px-4 py-3 transition-colors"
            >
              {{ auth.loading.value ? 'Enviando...' : 'Continuar com Email' }}
            </button>
          </form>
          <p v-if="auth.error.value" class="text-red-400 text-sm">{{ auth.error.value }}</p>
        </div>

        <div v-else class="text-center space-y-2">
          <div class="text-4xl mb-4">📬</div>
          <p class="text-white font-medium">Verifique seu email</p>
          <p class="text-neural-400 text-sm">Enviamos um link mágico para <strong class="text-white">{{ email }}</strong></p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'guest' })

const auth = useAuth()
const email = ref('')
const sent = ref(false)

async function handleLogin() {
  await auth.loginWithEmail(email.value)
  if (!auth.error.value) sent.value = true
}
</script>
