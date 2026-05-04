<template>
  <section class="product-grid">
    <ProductCard v-for="item in items" :key="item.itemid" :item="item" />
  </section>
</template>

<script setup>
import ProductCard from './ProductCard.vue'

defineProps({
  items: { type: Array, required: true },
})
</script>

<style scoped>
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: var(--spacing-md);
}
</style>
