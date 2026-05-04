import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/services/api'

export const useSearchStore = defineStore('search', () => {
  const keyword = ref('')
  const results = ref([])
  const totalCount = ref(0)
  const currentPage = ref(0)
  const loading = ref(false)
  const error = ref(null)

  const PAGE_SIZE = 20
  const totalPages = computed(() => Math.ceil(totalCount.value / PAGE_SIZE))
  const hasResults = computed(() => results.value.length > 0)

  async function search(kw, page = 0) {
    loading.value = true
    error.value = null
    keyword.value = kw
    currentPage.value = page

    try {
      const data = await api.get('/search', { params: { keyword: kw, page } })
      results.value = data.items
      totalCount.value = data.totalCount
    } catch (err) {
      error.value = err.message
      results.value = []
      totalCount.value = 0
    } finally {
      loading.value = false
    }
  }

  function reset() {
    results.value = []
    keyword.value = ''
    currentPage.value = 0
    totalCount.value = 0
    error.value = null
  }

  return {
    keyword,
    results,
    totalCount,
    currentPage,
    loading,
    error,
    totalPages,
    hasResults,
    PAGE_SIZE,
    search,
    reset,
  }
})
