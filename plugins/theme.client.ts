export default defineNuxtPlugin(() => {
  const stored = localStorage.getItem('nn-theme')
  const t: 'dark' | 'light' = stored === 'light' ? 'light' : 'dark'
  useTheme().set(t)
})
