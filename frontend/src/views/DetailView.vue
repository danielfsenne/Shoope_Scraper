<template>
  <div class="detail-view">
    <RouterLink to="/" class="back-link">← Voltar aos resultados</RouterLink>

    <LoadingSpinner v-if="store.loading" message="Carregando produto..." />

    <ErrorMessage
      v-else-if="store.error"
      :message="store.error"
      @retry="loadItem"
    />

    <ProductDetail v-else-if="store.item" :item="store.item" />
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import { useItemStore } from '@/stores/itemStore'
import ProductDetail from '@/components/ProductDetail.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import ErrorMessage from '@/components/ErrorMessage.vue'

const props = defineProps({
  itemid: { type: String, required: true },
  shopid: { type: String, required: true },
})

const store = useItemStore()

function loadItem() {
  store.fetchItem(props.itemid, props.shopid)
}

onMounted(loadItem)
onUnmounted(() => store.clear())
</script>

<style scoped>
.detail-view {
  min-height: 60vh;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  color: var(--color-primary);
  font-size: 0.95rem;
  font-weight: 500;
  margin-bottom: var(--spacing-lg);
  transition: color var(--transition-fast);
}

.back-link:hover {
  color: var(--color-primary-dark);
  text-decoration: underline;
}
</style>
