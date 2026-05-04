<template>
  <article class="product-card" @click="navigateToDetail">
    <div class="card-image-wrapper">
      <img
        :src="item.image ?? '/placeholder.png'"
        :alt="item.name"
        class="card-image"
        loading="lazy"
        @error="onImgError"
      />
    </div>
    <div class="card-body">
      <p class="card-name">{{ item.name }}</p>
      <p class="card-price">{{ formatPrice(item.price) }}</p>
      <div class="card-meta">
        <StarRating :value="item.rating" />
        <span class="sold-count">{{ formatSold(item.sold) }} vendidos</span>
      </div>
      <p class="card-shop">{{ item.shopName }}</p>
      <p v-if="item.location" class="card-location">📍 {{ item.location }}</p>
    </div>
  </article>
</template>

<script setup>
import { useRouter } from 'vue-router'
import StarRating from './StarRating.vue'

const props = defineProps({
  item: { type: Object, required: true },
})

const router = useRouter()

function formatPrice(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

function formatSold(value) {
  if (value >= 1000) return `${(value / 1000).toFixed(1)}k`
  return value
}

function navigateToDetail() {
  router.push({
    name: 'detail',
    params: { shopid: props.item.shopid, itemid: props.item.itemid },
  })
}

function onImgError(e) {
  e.target.src =
    'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="%23f0f0f0"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23aaa" font-size="14">Sem imagem</text></svg>'
}
</script>

<style scoped>
.product-card {
  background-color: var(--color-surface);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-card);
  overflow: hidden;
  cursor: pointer;
  transition:
    transform var(--transition-normal),
    box-shadow var(--transition-normal);
  display: flex;
  flex-direction: column;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-card-hover);
}

.card-image-wrapper {
  aspect-ratio: 1 / 1;
  overflow: hidden;
  background-color: var(--color-background);
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-normal);
}

.product-card:hover .card-image {
  transform: scale(1.05);
}

.card-body {
  padding: var(--spacing-sm) var(--spacing-md) var(--spacing-md);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  flex: 1;
}

.card-name {
  font-size: 0.85rem;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  color: var(--color-text);
}

.card-price {
  color: var(--color-primary);
  font-size: 1rem;
  font-weight: 700;
}

.card-meta {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  flex-wrap: wrap;
}

.sold-count {
  font-size: 0.75rem;
  color: var(--color-text-muted);
}

.card-shop {
  font-size: 0.78rem;
  color: var(--color-text-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.card-location {
  font-size: 0.75rem;
  color: var(--color-text-light);
}
</style>
