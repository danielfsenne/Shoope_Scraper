import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/services/api'

export const useItemStore = defineStore('item', () => {
  const item = ref(null)
  const loading = ref(false)
  const error = ref(null)

  async function fetchItem(itemid, shopid) {
    loading.value = true
    error.value = null
    item.value = null

    try {
      const data = await api.get('/item', { params: { itemid, shopid } })
      item.value = data.item
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  function clear() {
    item.value = null
    error.value = null
  }

  return { item, loading, error, fetchItem, clear }
})
