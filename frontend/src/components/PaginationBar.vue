<template>
  <nav v-if="totalPages > 1" class="pagination" aria-label="Paginação">
    <button
      class="page-btn"
      :disabled="currentPage === 0"
      @click="$emit('page-change', currentPage - 1)"
    >
      ‹ Anterior
    </button>

    <button
      v-for="page in visiblePages"
      :key="page"
      :class="['page-btn', 'page-number', { active: page === currentPage }]"
      @click="$emit('page-change', page)"
    >
      {{ page + 1 }}
    </button>

    <button
      class="page-btn"
      :disabled="currentPage >= totalPages - 1"
      @click="$emit('page-change', currentPage + 1)"
    >
      Próximo ›
    </button>
  </nav>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  currentPage: { type: Number, required: true },
  totalPages: { type: Number, required: true },
})

defineEmits(['page-change'])

const visiblePages = computed(() => {
  const total = props.totalPages
  const cur = props.currentPage
  const delta = 2
  const pages = []

  const start = Math.max(0, cur - delta)
  const end = Math.min(total - 1, cur + delta)

  for (let i = start; i <= end; i++) pages.push(i)
  return pages
})
</script>

<style scoped>
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: var(--spacing-xs);
  margin-top: var(--spacing-xl);
  flex-wrap: wrap;
}

.page-btn {
  padding: var(--spacing-xs) var(--spacing-md);
  border: 1px solid var(--color-border);
  background-color: var(--color-surface);
  border-radius: var(--radius-sm);
  font-size: 0.9rem;
  color: var(--color-text);
  transition:
    background-color var(--transition-fast),
    color var(--transition-fast),
    border-color var(--transition-fast);
}

.page-btn:hover:not(:disabled):not(.active) {
  background-color: var(--color-primary-light);
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.page-btn.active {
  background-color: var(--color-primary);
  color: #fff;
  border-color: var(--color-primary);
  font-weight: 700;
  cursor: default;
}

.page-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
</style>
