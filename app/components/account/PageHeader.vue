<script setup lang="ts">
type Props = { eyebrow: string; title: string; lead?: string };
defineProps<Props>();
</script>

<template>
  <header class="account-header">
    <div class="account-header__text">
      <p class="eyebrow">{{ eyebrow }}</p>
      <h1 class="title">{{ title }}</h1>
      <p v-if="lead" class="lead">{{ lead }}</p>
    </div>
    <div v-if="$slots.default" class="account-header__actions">
      <slot />
    </div>
  </header>
</template>

<style lang="scss" scoped>
.account-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-3);
  margin-bottom: var(--space-6);
  padding-block: var(--space-6) var(--space-4);
  border-bottom: 1px solid var(--color-border);

  @media (min-width: 840px) {
    padding-top: var(--space-8);
  }

  .lead {
    margin-top: var(--space-2);
  }
}

.account-header__text {
  min-width: 0;
}

.account-header__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}
</style>
