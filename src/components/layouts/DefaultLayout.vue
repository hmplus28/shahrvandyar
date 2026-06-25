<template>
  <div class="layout">
    <header class="layout__header">
      <div class="layout__container">
        <h1 class="layout__title">شهروند یار</h1>
      </div>
    </header>
    <main class="layout__main">
      <div class="layout__container">
        <slot />
      </div>
    </main>
  </div>
</template>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.layout__container {
  width: 100%;
  max-width: 72rem;
  margin-inline: auto;
  padding-inline: 1.5rem;
}

.layout__header {
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  padding-block: 1rem;
}

.layout__title {
  font-size: 1.25rem;
  font-weight: 700;
}

.layout__main {
  flex: 1;
  padding-block: 2rem;
}
</style>
