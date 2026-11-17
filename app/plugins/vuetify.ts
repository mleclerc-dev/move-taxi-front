import "@mdi/font/css/materialdesignicons.css";
import "vuetify/styles";
import { createVuetify, type ThemeDefinition } from "vuetify";

// Translations provided by Vuetify
import { fr, en } from "vuetify/locale";

export default defineNuxtPlugin((app) => {
  const moveTaxiTheme: ThemeDefinition = {
    dark: false,
    colors: {
      primary: "#571019",
      white: "#fff",
      beige: "#f2eeef",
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
    display: {
      mobileBreakpoint: "sm",
    },
    // Vuetify 4 : les boutons ne sont plus en majuscules par défaut
    defaults: {
      VBtn: { class: "text-uppercase" },
    },
    locale: {
      locale: "fr",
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
