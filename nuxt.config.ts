import vuetify, { transformAssetUrls } from "vite-plugin-vuetify";

export default defineNuxtConfig({
  compatibilityDate: "2026-11-17",
  extends: ["./api"],
  app: {
    head: {
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1",
      htmlAttrs: {
        lang: "fr",
      },
      // Polices chargées dans le <head> (et non via @import CSS) pour éviter une requête bloquante en chaîne
      link: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@300;400;500;600&family=Barlow:wght@300;400;500;600;700&family=Gilda+Display&display=swap",
        },
      ],
    },
  },
  site: {
    url: "https://www.movetaxi.fr",
    name: "Move Taxi",
  },
  modules: [
    "nuxt-security",
    "@nuxtjs/robots",
    "@nuxtjs/sitemap",
    (_options, nuxt) => {
      nuxt.hooks.hook("vite:extendConfig", (config) => {
        // @ts-expect-error
        config.plugins.push(vuetify({ autoImport: true }));
      });
    },
  ],
  security: {
    headers: {
      // TODO : définir une CSP adaptée (Google Maps, Google Fonts, styles inline Vuetify)
      contentSecurityPolicy: false,
      // Incompatible avec les ressources Google Maps chargées en cross-origin
      crossOriginEmbedderPolicy: false,
      // Le référent est nécessaire aux clés Google Maps restreintes par domaine
      referrerPolicy: "strict-origin-when-cross-origin",
    },
    // La limitation de débit est gérée par l'API Laravel
    rateLimiter: false,
  },
  sitemap: {
    exclude: ["/account/**", "/auth/verify-account"],
  },
  vite: {
    vue: {
      template: {
        transformAssetUrls,
      },
    },
    ssr: {
      noExternal: ["@googlemaps/js-api-loader"],
    },
  },
  runtimeConfig: {
    public: {
      baseUrl: "http://localhost:3000",
      homeUrl: "/account/home",
      loginUrl: "/auth/login",
      verificationUrl: "/auth/verify-account",
      // Surchargé par NUXT_PUBLIC_GOOGLE_MAP_API_KEY
      googleMapApiKey: "",
    },
  },
  build: {
    transpile: ["vuetify", "@googlemaps/js-api-loader"],
  },
  devtools: { enabled: true },
});
