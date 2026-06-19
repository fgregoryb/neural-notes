<template>
  <div class="min-h-screen bg-neural-950 text-white">
    <!-- Hero -->
    <LandingHero class="h-screen">
      <div class="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-10">
        <div class="inline-flex items-center gap-2 mb-6 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-sm text-neural-300">
          <div class="w-2 h-2 rounded-full bg-neural-500 animate-pulse" />
          Seu segundo cérebro com IA
        </div>

        <h1 class="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-br from-white via-neural-200 to-neural-400 bg-clip-text text-transparent leading-tight" style="font-family: 'Space Grotesk', sans-serif;">
          Neural Notes
        </h1>

        <p class="text-xl text-neural-300 max-w-2xl mb-10 leading-relaxed">
          Capture pensamentos. A IA descobre as conexões invisíveis entre eles.<br/>
          Transforme fragmentos em uma <em class="text-neural-400">rede viva de conhecimento</em>.
        </p>

        <div class="flex gap-4">
          <NuxtLink
            to="/login"
            class="bg-neural-600 hover:bg-neural-500 text-white font-medium px-8 py-3 rounded-xl transition-all hover:shadow-lg hover:shadow-neural-600/30"
          >
            Começar grátis
          </NuxtLink>
          <a
            href="#features"
            class="border border-white/20 hover:border-white/40 text-white/80 hover:text-white px-8 py-3 rounded-xl transition-all"
          >
            Ver demo
          </a>
        </div>

        <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-neural-600">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
          </svg>
        </div>
      </div>
    </LandingHero>

    <!-- Features -->
    <section id="features" class="max-w-6xl mx-auto px-4 py-24 grid md:grid-cols-3 gap-8">
      <div v-for="feature in features" :key="feature.title" class="bg-white/5 border border-white/5 rounded-2xl p-6 hover:bg-white/10 transition-colors">
        <div class="text-3xl mb-4">{{ feature.icon }}</div>
        <h3 class="text-white font-semibold mb-2">{{ feature.title }}</h3>
        <p class="text-neural-400 text-sm leading-relaxed">{{ feature.description }}</p>
      </div>
    </section>

    <!-- CTA -->
    <section class="text-center py-24 px-4">
      <h2 class="text-4xl font-bold text-white mb-4">Pronto para conectar suas ideias?</h2>
      <p class="text-neural-400 mb-8">Comece com 5 notas de exemplo já conectadas.</p>
      <NuxtLink
        to="/login"
        class="inline-block bg-gradient-to-r from-neural-600 to-purple-600 hover:from-neural-500 hover:to-purple-500 text-white font-medium px-10 py-4 rounded-xl transition-all hover:shadow-lg hover:shadow-neural-600/30 text-lg"
      >
        Criar conta grátis
      </NuxtLink>
    </section>

    <!-- Footer -->
    <footer class="border-t border-white/5 py-8 text-center text-neural-600 text-sm">
      Neural Notes — Construído com Claude API
    </footer>
  </div>
</template>

<script setup lang="ts">
const features = [
  {
    icon: '🧠',
    title: 'Grafo Neural Interativo',
    description: 'Visualize suas ideias como uma rede neural viva. Cada nota é um nó, cada conexão descoberta pela IA é uma sinapse.',
  },
  {
    icon: '✦',
    title: 'IA que Descobre Padrões',
    description: 'Claude analisa suas notas e revela temas recorrentes, conexões ocultas e contradições no seu próprio pensamento.',
  },
  {
    icon: '⚡',
    title: 'Captura Ultra-Rápida',
    description: 'Editor com suporte a markdown, tags automáticas por IA, e autosave. Foco em escrever, não em organizar.',
  },
]
</script>
