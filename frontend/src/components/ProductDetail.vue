<template>
  <div class="product-detail">
    <!-- Galeria de imagens -->
    <div class="gallery">
      <div class="gallery-main">
        <img
          :src="selectedImage"
          :alt="item.name"
          class="main-image"
          @error="onImgError"
        />
      </div>
      <div v-if="item.images.length > 1" class="gallery-thumbnails">
        <img
          v-for="(img, idx) in item.images"
          :key="idx"
          :src="img"
          :alt="`${item.name} ${idx + 1}`"
          :class="['thumbnail', { active: selectedIndex === idx }]"
          loading="lazy"
          @click="selectedIndex = idx"
          @error="onImgError"
        />
      </div>
    </div>

    <!-- Informações principais -->
    <div class="info">
      <h1 class="product-name">{{ item.name }}</h1>

      <div class="rating-row">
        <StarRating :value="item.rating" :show-value="true" />
        <span class="text-muted">{{ item.ratingCount.toLocaleString('pt-BR') }} avaliações</span>
        <span class="divider">|</span>
        <span class="text-muted">{{ item.sold.toLocaleString('pt-BR') }} vendidos</span>
      </div>

      <div class="price-block">
        <span class="price-main">{{ formatPrice(item.price) }}</span>
        <span v-if="item.priceMax > item.price" class="price-range">
          até {{ formatPrice(item.priceMax) }}
        </span>
      </div>

      <div class="shop-block">
        <span class="shop-label">Vendido por</span>
        <span class="shop-name">{{ item.shopName }}</span>
        <span v-if="item.shopLocation" class="shop-location">📍 {{ item.shopLocation }}</span>
      </div>

      <div v-if="item.stock > 0" class="stock-info">
        <span class="stock-badge">{{ item.stock }} em estoque</span>
      </div>

      <!-- Atributos -->
      <div v-if="item.attributes && item.attributes.length" class="attributes">
        <h3 class="section-title">Especificações</h3>
        <dl class="attr-list">
          <div
            v-for="attr in item.attributes"
            :key="attr.name"
            class="attr-row"
          >
            <dt class="attr-name">{{ attr.name }}</dt>
            <dd class="attr-value">{{ attr.value }}</dd>
          </div>
        </dl>
      </div>

      <!-- Descrição -->
      <div v-if="item.description" class="description">
        <h3 class="section-title">Descrição</h3>
        <p class="description-text">{{ item.description }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import StarRating from './StarRating.vue'

const props = defineProps({
  item: { type: Object, required: true },
})

const selectedIndex = ref(0)
const selectedImage = computed(
  () => props.item.images?.[selectedIndex.value] ?? ''
)

function formatPrice(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

function onImgError(e) {
  e.target.src =
    'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="%23f0f0f0"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23aaa" font-size="18">Sem imagem</text></svg>'
}
</script>

<style scoped>
.product-detail {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-xl);
  align-items: start;
}

@media (max-width: 768px) {
  .product-detail {
    grid-template-columns: 1fr;
  }
}

/* ── Galeria ─────────────────────────── */

.gallery-main {
  border-radius: var(--radius-md);
  overflow: hidden;
  background-color: var(--color-background);
  aspect-ratio: 1 / 1;
}

.main-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.gallery-thumbnails {
  display: flex;
  gap: var(--spacing-sm);
  margin-top: var(--spacing-sm);
  flex-wrap: wrap;
}

.thumbnail {
  width: 64px;
  height: 64px;
  object-fit: cover;
  border-radius: var(--radius-sm);
  border: 2px solid var(--color-border);
  cursor: pointer;
  transition: border-color var(--transition-fast);
}

.thumbnail.active,
.thumbnail:hover {
  border-color: var(--color-primary);
}

/* ── Info ────────────────────────────── */

.info {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.product-name {
  font-size: 1.2rem;
  font-weight: 600;
  line-height: 1.4;
  color: var(--color-text);
}

.rating-row {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  flex-wrap: wrap;
  font-size: 0.85rem;
}

.divider {
  color: var(--color-border);
}

.price-block {
  display: flex;
  align-items: baseline;
  gap: var(--spacing-sm);
  padding: var(--spacing-md);
  background-color: var(--color-primary-light);
  border-radius: var(--radius-md);
}

.price-main {
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--color-primary);
}

.price-range {
  font-size: 1rem;
  color: var(--color-text-muted);
}

.shop-block {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  flex-wrap: wrap;
  font-size: 0.9rem;
}

.shop-label {
  color: var(--color-text-muted);
}

.shop-name {
  font-weight: 600;
}

.shop-location {
  color: var(--color-text-muted);
  font-size: 0.85rem;
}

.stock-info {
  display: flex;
  align-items: center;
}

.stock-badge {
  background-color: #e8f5e9;
  color: var(--color-success);
  font-size: 0.85rem;
  font-weight: 600;
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--radius-sm);
}

.section-title {
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: var(--spacing-sm);
  padding-bottom: var(--spacing-xs);
  border-bottom: 2px solid var(--color-primary);
  color: var(--color-text);
}

/* ── Atributos ───────────────────────── */

.attr-list {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1px;
  background-color: var(--color-border);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  overflow: hidden;
}

.attr-row {
  display: grid;
  grid-template-columns: 160px 1fr;
  background-color: var(--color-surface);
}

.attr-name {
  padding: var(--spacing-sm) var(--spacing-md);
  background-color: var(--color-background);
  font-size: 0.85rem;
  color: var(--color-text-muted);
  font-weight: 500;
  border-right: 1px solid var(--color-border);
}

.attr-value {
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: 0.85rem;
  color: var(--color-text);
}

/* ── Descrição ───────────────────────── */

.description-text {
  font-size: 0.9rem;
  line-height: 1.7;
  color: var(--color-text);
  white-space: pre-wrap;
  max-height: 300px;
  overflow-y: auto;
  padding: var(--spacing-md);
  background-color: var(--color-background);
  border-radius: var(--radius-sm);
}
</style>
