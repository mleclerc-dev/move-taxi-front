<script setup lang="ts">
type Props = { eyebrow: string; title: string; lead?: string };
defineProps<Props>();
</script>

<template>
  <header class="account-header">
    <p class="eyebrow">{{ eyebrow }}</p>
    <h1 class="title">{{ title }}</h1>
    <p v-if="lead" class="lead">{{ lead }}</p>
    <div v-if="$slots.default" class="account-header__actions">
      <slot />
    </div>
  </header>
</template>

<style lang="scss" scoped>
.account-header {
  padding-block: var(--space-8) var(--space-6);

  .lead {
    margin-top: var(--space-2);
  }
}

.account-header__actions {
  margin-top: var(--space-3);
}
</style>
