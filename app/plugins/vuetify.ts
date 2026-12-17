// Styles Vuetify découpés : sans la palette Material complète (colors.css, inutilisée)
// et avec des utilitaires allégés au build (cf. build/purge-vuetify-utilities.mjs)
import "vuetify/styles/layers";
import "vuetify/styles/core";
import "vuetify/styles/utilities";
import { h } from "vue";
import { createVuetify, type IconProps, type IconSet, type ThemeDefinition } from "vuetify";
import { aliases, mdi } from "vuetify/iconsets/mdi-svg";
import { mdiIcons } from "~/utils/mdi-icons";

// Icônes en SVG : "mdi-xxx" est résolu vers son tracé (cf. utils/mdi-icons.ts),
// les icônes internes de Vuetify ($close, $dropdown...) passent par les alias SVG officiels.
const mdiSvgByName: IconSet = {
  component: (props: IconProps) =>
    h(mdi.component, {
      ...props,
      icon: typeof props.icon === "string" ? (mdiIcons[props.icon] ?? props.icon) : props.icon,
    }),
};

// Translations provided by Vuetify
import { fr, en } from "vuetify/locale";

export default defineNuxtPlugin((app) => {
  const moveTaxiTheme: ThemeDefinition = {
    dark: false,
    colors: {
      // Aligné sur les tokens CSS (app/assets/scss/_tokens.scss)
      primary: "#571019",
      secondary: "#16130f",
      accent: "#b08d57",
      background: "#faf7f4",
      surface: "#ffffff",
      "on-background": "#1f1b17",
      "on-surface": "#1f1b17",
      white: "#fff",
      beige: "#f1ebe4",
      "gray-900": "#18181b",
      "gray-800": "#27272a",
      "gray-700": "#3f3f46",
      "gray-600": "#52525b",
      "gray-500": "#71717a",
      "gray-400": "#a1a1aa",
      "gray-300": "#d4d4d8",
    },
  };

  const vuetify = createVuetify({
    ssr: true,
    icons: {
      defaultSet: "mdi",
      aliases,
      sets: { mdi: mdiSvgByName },
    },
    display: {
      mobileBreakpoint: "sm",
    },
    // Vuetify 4 : les boutons ne sont plus en majuscules par défaut
    defaults: {
      VBtn: { class: "text-uppercase" },
    },
    locale: {
      locale: isEnglishPath(useRequestURL().pathname) ? "en" : "fr",
      fallback: "en",
      messages: { fr, en },
    },
    theme: {
      defaultTheme: "moveTaxiTheme",
      themes: {
        moveTaxiTheme,
      },
    },
  });

  app.vueApp.use(vuetify);
});
