<script setup lang="ts">
import AppHeader from "~/components/layouts/AppHeader.vue";
import AppFooter from "~/components/layouts/AppFooter.vue";
import AppSnackbar from "~/components/layouts/AppSnackbar.vue";
</script>

<template>
  <v-app>
    <AppHeader />
    <main>
      <slot />
    </main>
    <AppFooter />
    <AppSnackbar/>
  </v-app>
</template>
