<template>
  <div class="stars" :title="`${value.toFixed(1)} de 5`">
    <span
      v-for="n in 5"
      :key="n"
      :class="['star', n <= filled ? 'star-filled' : 'star-empty']"
    >★</span>
    <span v-if="showValue" class="stars-value">{{ value.toFixed(1) }}</span>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  value: { type: Number, default: 0 },
  showValue: { type: Boolean, default: false },
})

const filled = computed(() => Math.round(props.value))
</script>

<style scoped>
.stars {
  display: inline-flex;
  align-items: center;
  gap: 1px;
}

.star {
  font-size: 0.85rem;
  line-height: 1;
}

.star-filled {
  color: var(--color-star);
}

.star-empty {
  color: #ddd;
}

.stars-value {
  margin-left: var(--spacing-xs);
  font-size: 0.8rem;
  color: var(--color-text-muted);
}
</style>
