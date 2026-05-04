<template>
  <div class="not-found">
    <p class="not-found-icon">🔍</p>
    <h1 class="not-found-title">Página não encontrada</h1>
    <p class="text-muted">O endereço que você acessou não existe.</p>
    <RouterLink to="/" class="home-link">Ir para a página inicial</RouterLink>
  </div>
</template>

<style scoped>
.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-md);
  padding: var(--spacing-2xl);
  text-align: center;
  min-height: 60vh;
}

.not-found-icon {
  font-size: 4rem;
}

.not-found-title {
  font-size: 1.5rem;
  font-weight: 700;
}

.home-link {
  margin-top: var(--spacing-md);
  background-color: var(--color-primary);
  color: #fff;
  padding: var(--spacing-sm) var(--spacing-xl);
  border-radius: var(--radius-full);
  font-weight: 600;
  transition: background-color var(--transition-fast);
}

.home-link:hover {
  background-color: var(--color-primary-dark);
}
</style>
