<template>
  <div class="home">
    <SearchBar
      :initial-value="store.keyword"
      :loading="store.loading"
      @search="onSearch"
    />

    <LoadingSpinner v-if="store.loading" message="Buscando produtos..." />

    <ErrorMessage
      v-else-if="store.error"
      :message="store.error"
      @retry="onRetry"
    />

    <template v-else-if="store.hasResults">
      <div class="results-header">
        <p class="results-count">
          <strong>{{ store.totalCount.toLocaleString('pt-BR') }}</strong>
          resultado{{ store.totalCount !== 1 ? 's' : '' }} para
          "<span class="text-primary">{{ store.keyword }}</span>"
        </p>
      </div>

      <ProductGrid :items="store.results" />

      <PaginationBar
        :current-page="store.currentPage"
        :total-pages="store.totalPages"
        @page-change="onPageChange"
      />
    </template>

    <div v-else-if="!store.loading && store.keyword && !store.hasResults" class="empty-state">
      <p>Nenhum produto encontrado para "<strong>{{ store.keyword }}</strong>".</p>
      <p class="text-muted">Tente outro termo de busca.</p>
    </div>

    <div v-else-if="!store.keyword" class="welcome">
      <p class="welcome-title">🛍️ Encontre qualquer produto na Shopee</p>
      <p class="text-muted">Digite uma palavra-chave acima para começar.</p>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useSearchStore } from '@/stores/searchStore'
import SearchBar from '@/components/SearchBar.vue'
import ProductGrid from '@/components/ProductGrid.vue'
import PaginationBar from '@/components/PaginationBar.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import ErrorMessage from '@/components/ErrorMessage.vue'

const store = useSearchStore()
const route = useRoute()
const router = useRouter()

onMounted(() => {
  const q = route.query.q?.trim()
  const page = Math.max(0, parseInt(route.query.page ?? '0', 10) || 0)
  if (q) store.search(q, page)
})

function onSearch(keyword) {
  router.push({ query: { q: keyword } })
  store.search(keyword, 0)
}

function onPageChange(page) {
  router.push({ query: { q: store.keyword, page } })
  store.search(store.keyword, page)
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function onRetry() {
  if (store.keyword) store.search(store.keyword, store.currentPage)
}
</script>

<style scoped>
.home {
  min-height: 60vh;
}

.results-header {
  margin-bottom: var(--spacing-md);
}

.results-count {
  font-size: 0.95rem;
  color: var(--color-text-muted);
}

.empty-state,
.welcome {
  text-align: center;
  padding: var(--spacing-2xl) var(--spacing-md);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  color: var(--color-text-muted);
}

.welcome-title {
  font-size: 1.3rem;
  font-weight: 600;
  color: var(--color-text);
}
</style>
