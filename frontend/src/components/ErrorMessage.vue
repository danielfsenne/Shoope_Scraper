<template>
  <div class="error-box" role="alert">
    <span class="error-icon">⚠️</span>
    <p class="error-text">{{ message }}</p>
    <button v-if="showRetry" class="retry-btn" @click="$emit('retry')">
      Tentar novamente
    </button>
  </div>
</template>

<script setup>
defineProps({
  message: { type: String, required: true },
  showRetry: { type: Boolean, default: true },
})
defineEmits(['retry'])
</script>

<style scoped>
.error-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-xl);
  background-color: var(--color-error-bg);
  border: 1px solid #f5c6cb;
  border-radius: var(--radius-md);
  text-align: center;
  max-width: 480px;
  margin: var(--spacing-xl) auto;
}

.error-icon {
  font-size: 2rem;
}

.error-text {
  color: var(--color-error);
  font-size: 0.95rem;
  line-height: 1.5;
}

.retry-btn {
  background-color: var(--color-primary);
  color: #fff;
  border: none;
  padding: var(--spacing-sm) var(--spacing-lg);
  border-radius: var(--radius-full);
  font-size: 0.9rem;
  font-weight: 600;
  transition: background-color var(--transition-fast);
}

.retry-btn:hover {
  background-color: var(--color-primary-dark);
}
</style>
