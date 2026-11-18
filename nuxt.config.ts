import { fileURLToPath } from "node:url";
import vuetify, { transformAssetUrls } from "vite-plugin-vuetify";

const PURGE_VUETIFY_UTILITIES = fileURLToPath(new URL("./build/purge-vuetify-utilities.mjs", import.meta.url));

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
    },
  },
  site: {
    url: "https://www.movetaxi.fr",
    name: "Move Taxi Moto",
    description: "Service de taxi moto à Paris et en Île-de-France : aéroports, gares et mise à disposition.",
    defaultLocale: "fr",
  },
  // Pages privées ou sans intérêt de recherche : noindex (et exclues du sitemap)
  routeRules: {
    "/account/**": { robots: false },
    "/auth/**": { robots: false },
    // « Équipements » n'a pas de page propre : l'adresse renvoie vers la sécurité (évite une 404 indexable)
    "/equipments": { redirect: { to: "/equipments/security", statusCode: 301 } },
    // Photos sources : cache navigateur long (les images optimisées /_ipx sont réglées dans image.ipx)
    "/images/**": { headers: { "cache-control": "public, max-age=2592000, stale-while-revalidate=86400" } },
  },
  modules: [
    "@nuxt/fonts",
    "@vite-pwa/nuxt",
    "@nuxt/image",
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
    // Les pages n'ont pas à être lues par d'autres sites : pas d'en-tête Access-Control-Allow-Origin: *
    corsHandler: false,
  },
  // Polices auto-hébergées (téléchargées au build) : plus de requête bloquante vers Google Fonts
  fonts: {
    families: [
      { name: "Jost", provider: "google", weights: [400, 500, 600], styles: ["normal"] },
      { name: "Gilda Display", provider: "google", weights: [400], styles: ["normal"] },
    ],
    defaults: { subsets: ["latin", "latin-ext"] },
  },
  pwa: {
    registerType: "autoUpdate",
    manifest: {
      name: "Move Taxi Moto",
      short_name: "Move Taxi",
      description: "Réservez votre taxi moto à Paris et en Île-de-France.",
      lang: "fr",
      start_url: "/",
      scope: "/",
      display: "standalone",
      orientation: "portrait",
      theme_color: "#571019",
      background_color: "#faf7f4",
      categories: ["travel", "navigation"],
      icons: [
        { src: "/icons/pwa-192x192.png", sizes: "192x192", type: "image/png" },
        { src: "/icons/pwa-512x512.png", sizes: "512x512", type: "image/png" },
        { src: "/icons/maskable-icon-512x512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      ],
      shortcuts: [
        { name: "Réserver une course", url: "/booking", icons: [{ src: "/icons/pwa-192x192.png", sizes: "192x192" }] },
        { name: "Tarifs", url: "/pricing", icons: [{ src: "/icons/pwa-192x192.png", sizes: "192x192" }] },
      ],
    },
    generateSW: {
      // Rendu serveur : les pages HTML et l'API (données personnelles, session) ne sont jamais mises en cache
      navigateFallback: null,
      globPatterns: ["**/*.{js,css,svg,png,ico,woff2}"],
      runtimeCaching: [
        {
          urlPattern: /\/(?:_ipx|images)\//,
          handler: "CacheFirst",
          options: {
            cacheName: "images",
            expiration: { maxEntries: 120, maxAgeSeconds: 60 * 60 * 24 * 30 },
          },
        },
        {
          urlPattern: /^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,
          handler: "StaleWhileRevalidate",
          options: {
            cacheName: "google-fonts",
            expiration: { maxEntries: 20, maxAgeSeconds: 60 * 60 * 24 * 365 },
          },
        },
      ],
    },
    client: {
      installPrompt: true,
    },
    devOptions: {
      enabled: false,
    },
  },
  image: {
    // WebP redimensionné à la taille d'affichage (mesuré plus léger que l'AVIF à qualité égale sur ces photos)
    format: ["webp"],
    // 85 : photos nettes (une seule compression, faite par IPX à partir des originaux)
    quality: 85,
    // Cache navigateur des images optimisées : 30 jours (IPX : 60 s par défaut)
    ipx: { maxAge: 2592000 },
  },
  sitemap: {
    exclude: ["/account/**", "/auth/**"],
    // Pages de destination générées depuis les forfaits de l’administration (server/api/__sitemap__)
    sources: ["/api/__sitemap__/destinations"],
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
  postcss: {
    plugins: {
      // Ne garde que les classes utilitaires Vuetify réellement utilisées (cf. build/purge-vuetify-utilities.mjs)
      [PURGE_VUETIFY_UTILITIES]: {},
    },
    // Nuxt n'exécute que les plugins listés ici : le nôtre passe en premier, cssnano reste en dernier
    order: (names: string[]) => [PURGE_VUETIFY_UTILITIES, ...names.filter((name) => name !== PURGE_VUETIFY_UTILITIES)],
  },
  build: {
    transpile: ["vuetify", "@googlemaps/js-api-loader"],
  },
  devtools: { enabled: true },
  experimental: {
    // Transitions natives entre pages (View Transitions API) : fondu léger, sans JS supplémentaire
    viewTransition: true,
  },
  features: {
    // CSS des composants (y compris ceux de Vuetify) inline dans le HTML :
    // supprime une dizaine de requêtes bloquantes avant le premier affichage
    inlineStyles: () => true,
  },
  nitro: {
    // Fichiers statiques pré-compressés (gzip + brotli)
    compressPublicAssets: true,
  },
});
