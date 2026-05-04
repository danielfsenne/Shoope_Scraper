<template>
  <form class="search-bar" @submit.prevent="handleSubmit">
    <input
      v-model="inputValue"
      type="search"
      class="search-input"
      placeholder="Buscar produtos na Shopee..."
      :disabled="loading"
      autocomplete="off"
      autofocus
    />
    <button
      type="submit"
      class="search-btn"
      :disabled="loading || !inputValue.trim()"
    >
      <span v-if="loading">Buscando...</span>
      <span v-else>Buscar</span>
    </button>
  </form>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  initialValue: { type: String, default: '' },
  loading: { type: Boolean, default: false },
})

const emit = defineEmits(['search'])

const inputValue = ref(props.initialValue)

watch(
  () => props.initialValue,
  (val) => {
    inputValue.value = val
  }
)

function handleSubmit() {
  const kw = inputValue.value.trim()
  if (kw) emit('search', kw)
}
</script>

<style scoped>
.search-bar {
  display: flex;
  gap: var(--spacing-sm);
  width: 100%;
  max-width: 700px;
  margin: 0 auto var(--spacing-xl);
}

.search-input {
  flex: 1;
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: 1rem;
  border: 2px solid var(--color-border);
  border-radius: var(--radius-full);
  outline: none;
  transition: border-color var(--transition-fast);
  background-color: var(--color-surface);
}

.search-input:focus {
  border-color: var(--color-primary);
}

.search-input:disabled {
  background-color: var(--color-background);
  cursor: not-allowed;
}

.search-btn {
  padding: var(--spacing-sm) var(--spacing-xl);
  background-color: var(--color-primary);
  color: #fff;
  border: none;
  border-radius: var(--radius-full);
  font-size: 1rem;
  font-weight: 600;
  white-space: nowrap;
  transition: background-color var(--transition-fast);
}

.search-btn:hover:not(:disabled) {
  background-color: var(--color-primary-dark);
}

.search-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
