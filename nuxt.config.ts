export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@vueuse/nuxt'],
  components: [{ path: '~/components', pathPrefix: false }],
  runtimeConfig: {
    anthropicApiKey: process.env.ANTHROPIC_API_KEY ?? '',
    supabaseServiceKey: process.env.SUPABASE_SERVICE_KEY ?? '',
    public: {
      supabaseUrl: process.env.SUPABASE_URL ?? '',
      supabaseAnonKey: process.env.SUPABASE_ANON_KEY ?? '',
    },
  },
  typescript: {
    strict: true,
    typeCheck: true,
  },
  vite: {
    worker: {
      format: 'es',
    },
  },
})
