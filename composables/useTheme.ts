export function useTheme() {
  const theme = useState<'dark' | 'light'>('theme', () => 'dark')

  function apply(t: 'dark' | 'light') {
    if (import.meta.client) {
      document.documentElement.classList.toggle('light', t === 'light')
      localStorage.setItem('nn-theme', t)
    }
  }
  function set(t: 'dark' | 'light') { theme.value = t; apply(t) }
  function toggle() { set(theme.value === 'dark' ? 'light' : 'dark') }

  return { theme: readonly(theme), set, toggle }
}
