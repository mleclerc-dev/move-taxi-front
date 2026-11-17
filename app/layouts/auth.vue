<script setup lang="ts">
import AppAuthHeader from "~/components/layouts/AppAuthHeader.vue";
import AppFooter from "~/components/layouts/AppFooter.vue";
import AppSnackbar from "~/components/layouts/AppSnackbar.vue";
</script>

<template>
  <v-app>
    <AppAuthHeader />
    <main class="auth-layout">
      <slot />
    </main>
    <AppFooter />
    <AppSnackbar />
  </v-app>
</template>

<style style="scoped">
main.auth-layout > .v-application {
  background: var(
    --beige-50,
    linear-gradient(
      0deg,
      rgba(242, 238, 239, 0.4) 0%,
      rgba(242, 238, 239, 0.4) 100%
    ),
    #fff
  ) !important;
}
</style>
