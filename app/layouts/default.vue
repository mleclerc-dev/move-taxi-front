<script setup lang="ts">
import AppHeader from "~/components/layouts/AppHeader.vue";
import AppFooter from "~/components/layouts/AppFooter.vue";
import AppSnackbar from "~/components/layouts/AppSnackbar.vue";

const route = useRoute();

// Header transparent au-dessus des heros sombres (activé page par page via definePageMeta)
const headerOverlay = computed(() => route.meta.headerOverlay === true);
</script>

<template>
  <v-app>
    <a href="#contenu" class="skip-link">Aller au contenu</a>
    <AppHeader :overlay="headerOverlay" />
    <main id="contenu" tabindex="-1" :class="{ 'main--overlay': headerOverlay }">
      <slot />
    </main>
    <AppFooter />
    <SharedBackToTop />
    <AppSnackbar />
  </v-app>
</template>
