<script setup lang="ts">
// Lien simple (rechargement complet) : la langue reste fixe pendant toute la vie d'une page
const route = useRoute();
const { $isEnglish } = useNuxtApp();

// Passés par v-bind : ces valeurs ne doivent pas être traduites ni préfixées par la langue courante
const link = computed(() =>
  $isEnglish
    ? { href: stripLocale(route.fullPath), hreflang: "fr", lang: "fr", "aria-label": "Version française" }
    : { href: localizePath(route.fullPath, true), hreflang: "en", lang: "en", "aria-label": "English version" }
);
const code = computed(() => ($isEnglish ? "FR" : "EN"));
</script>

<template>
  <a class="language-switch" v-bind="link">
    <v-icon icon="mdi-web" size="17" aria-hidden="true" />
    <span v-text="code" />
  </a>
</template>

<style lang="scss" scoped>
.language-switch {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  min-width: 44px;
  min-height: 44px;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.06em;
  color: inherit;
  text-decoration: none;
  transition: color 0.15s ease;

  &:hover {
    color: var(--color-brand);
  }

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 2px;
    border-radius: 4px;
  }
}
</style>

<style lang="scss">
// Bandeau transparent au-dessus du hero : même couleur que le reste du menu
.site-header--transparent .language-switch {
  color: #fff;

  &:hover {
    color: var(--color-accent);
  }
}
</style>
