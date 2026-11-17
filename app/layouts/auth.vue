<script setup lang="ts">
import AppAuthHeader from "~/components/layouts/AppAuthHeader.vue";
import AppFooter from "~/components/layouts/AppFooter.vue";
import AppSnackbar from "~/components/layouts/AppSnackbar.vue";
</script>

<template>
  <v-app>
    <a href="#contenu" class="skip-link">Aller au contenu</a>
    <AppAuthHeader />
    <main id="contenu" tabindex="-1" class="auth-layout">
      <slot />
    </main>
    <AppFooter />
    <AppSnackbar />
  </v-app>
</template>

<style>
main.auth-layout {
  min-height: calc(100svh - 80px);
  background: var(--color-cream);
}
</style>
