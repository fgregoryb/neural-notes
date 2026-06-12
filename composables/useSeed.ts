export function useSeed() {
  const loading = useState('seed-loading', () => false)
  async function loadDemo() {
    loading.value = true
    try {
      await $fetch('/api/seed', { method: 'POST', headers: await useAuthHeaders() })
      await Promise.all([useNotes().fetchNotes(), useConnections().fetchConnections(), useConnections().fetchClusters()])
    } finally { loading.value = false }
  }
  return { loading: readonly(loading), loadDemo }
}
