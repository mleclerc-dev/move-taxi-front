import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import vuetify, { transformAssetUrls } from "vite-plugin-vuetify";
import { i18nTemplateTransform } from "./build/i18n-template-transform.mjs";

const PURGE_VUETIFY_UTILITIES = fileURLToPath(new URL("./build/purge-vuetify-utilities.mjs", import.meta.url));

// Origines de l'API autorisées par la CSP : production, et celle de l'environnement de build
const API_ORIGINS = [
  ...new Set(
    ["https://admin.movetaxi.fr", process.env.NUXT_PUBLIC_API_BASE_URL]
      .filter((url): url is string => Boolean(url))
      .map((url) => new URL(url).origin)
  ),
];
// Seul attribut de script autorisé : le gestionnaire d'erreur ajouté par @nuxt/image à chaque image
const NUXT_IMAGE_HANDLER = createHash("sha256").update("this.setAttribute('data-error', 1)").digest("base64");

// Photos réelles des courses (Google Images, recherche locale), ajoutées aux pages du sitemap.
// Passées par les routeRules de chaque page (français et anglais) : déclarées dans sitemap.urls,
// elles créaient une seconde entrée pour la même page au lieu de compléter celle découverte automatiquement.
const SITEMAP_GALLERY = ["quai-notre-dame", "opera-garnier", "molitor", "quartier-madeleine", "invalides", "marais-aube"];
const SITEMAP_IMAGES: Record<string, string[]> = {
  "/": [
    "/images/home/taxi-moto-aeroport-roissy-cdg.webp",
    "/images/home/taxi-moto-gare-de-l-est.webp",
    "/images/home/taxi-moto-quartier-affaires.webp",
    "/images/home/taxi-moto-orly-depose.webp",
  ],
  "/about": SITEMAP_GALLERY.map((name) => `/images/gallery/${name}.webp`),
  "/pricing": ["aeroport-roissy-cdg-terminal-2", "aeroport-orly", "gare-de-l-est", "quartier-opera"].map(
    (name) => `/images/pricing/${name}@2x.webp`
  ),
  "/mise-a-disposition-taxi-moto": ["/images/disposal/taxi-moto-attente-bureaux.webp"],
};
const SITEMAP_IMAGE_RULES = Object.fromEntries(
  Object.entries(SITEMAP_IMAGES).flatMap(([path, images]) => {
    const rule = { sitemap: { images: images.map((loc) => ({ loc })) } };
    return [
      [path, rule],
      [path === "/" ? "/en" : `/en${path}`, rule],
    ];
  })
);

export default defineNuxtConfig({
  // En développement, le rechargement à chaud de Vite n'est pas compatible avec la CSP stricte
  $development: {
    security: { headers: { contentSecurityPolicy: false } },
  },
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
    "/en/account/**": { robots: false },
    "/en/auth/**": { robots: false },
    // « Équipements » n'a pas de page propre : l'adresse renvoie vers la sécurité (évite une 404 indexable)
    "/equipments": { redirect: { to: "/equipments/security", statusCode: 301 } },
    "/en/equipments": { redirect: { to: "/en/equipments/security", statusCode: 301 } },
    // Photos sources : cache navigateur long (les images optimisées /_ipx sont réglées dans image.ipx)
    "/images/**": { headers: { "cache-control": "public, max-age=2592000, stale-while-revalidate=86400" } },
    // Vidéos d'ambiance (hero, galerie) : même cache long ; jamais mises en cache par le service worker (requêtes partielles)
    "/videos/**": { headers: { "cache-control": "public, max-age=2592000, stale-while-revalidate=86400" } },
    ...SITEMAP_IMAGE_RULES,
  },
  modules: [
    "@nuxt/fonts",
    "@vite-pwa/nuxt",
    "@nuxt/image",
    "nuxt-security",
    "@nuxtjs/i18n",
    "@nuxtjs/robots",
    "@nuxtjs/sitemap",
    (_options, nuxt) => {
      nuxt.hooks.hook("vite:extendConfig", (config) => {
        // @ts-expect-error
        config.plugins.push(vuetify({ autoImport: true }));
      });
    },
  ],
  hooks: {
    // Le catalogue anglais n'est téléchargé que sur les pages anglaises
    "build:manifest": (manifest) => {
      for (const [key, chunk] of Object.entries(manifest)) {
        if (key.endsWith("i18n/en.json")) {
          chunk.prefetch = false;
          chunk.preload = false;
        }
      }
    },
  },
  i18n: {
    // Français à la racine (URL déjà indexées), anglais sous /en ; aucune redirection selon le navigateur
    strategy: "prefix_except_default",
    defaultLocale: "fr",
    baseUrl: "https://www.movetaxi.fr",
    detectBrowserLanguage: false,
    // Les textes sont gérés par app/i18n/en.json : le moteur de messages de vue-i18n n'est pas embarqué
    bundle: { runtimeOnly: true, dropMessageCompiler: true, fullInstall: false, compositionOnly: true },
    locales: [
      { code: "fr", language: "fr-FR", name: "Français" },
      { code: "en", language: "en", name: "English" },
    ],
  },
  security: {
    headers: {
      // CSP stricte par nonce, selon la recommandation de Google pour Maps JavaScript API.
      // Styles inline conservés : Vuetify et l'optimisation du CSS critique en dépendent.
      contentSecurityPolicy: {
        "default-src": ["'self'"],
        "base-uri": ["'self'"],
        "object-src": ["'none'"],
        "form-action": ["'self'"],
        "frame-ancestors": ["'self'"],
        // 'unsafe-eval' et blob: figurent dans la politique officielle de Google pour Maps
        "script-src": ["'nonce-{{nonce}}'", "'strict-dynamic'", "https:", "'unsafe-eval'", "blob:"],
        "script-src-attr": ["'unsafe-hashes'", `'sha256-${NUXT_IMAGE_HANDLER}'`],
        "style-src": ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        // Google Ads (après accord) : balise gtag.js, pixels de conversion et de remarketing
        "img-src": ["'self'", "data:", "blob:", "https://*.googleapis.com", "https://*.gstatic.com", "*.google.com", "*.googleusercontent.com", "https://*.google.fr", "https://*.doubleclick.net", "https://www.googleadservices.com", "https://www.googletagmanager.com"],
        "font-src": ["'self'", "https://fonts.gstatic.com"],
        "connect-src": ["'self'", ...API_ORIGINS, "https://*.googleapis.com", "*.google.com", "https://*.gstatic.com", "https://*.google.fr", "https://*.doubleclick.net", "https://www.googleadservices.com", "https://www.googletagmanager.com", "data:", "blob:"],
        "media-src": ["'self'"],
        "frame-src": ["*.google.com", "https://*.doubleclick.net", "https://www.googletagmanager.com"],
        "worker-src": ["'self'", "blob:"],
        "manifest-src": ["'self'"],
        "upgrade-insecure-requests": false,
      },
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
    // Un seul fichier /sitemap.xml (adresse déjà déclarée), avec les versions française et anglaise
    sitemaps: false,
    exclude: ["/account/**", "/auth/**", "/en/account/**", "/en/auth/**"],
    // Pages de destination générées depuis les forfaits de l’administration (server/api/__sitemap__)
    sources: ["/api/__sitemap__/destinations"],
    // Photos des pages : voir SITEMAP_IMAGE_RULES (routeRules)
  },
  vite: {
    vue: {
      template: {
        transformAssetUrls,
        // Textes et liens passent par la langue de la page (cf. build/i18n-template-transform.mjs)
        compilerOptions: { nodeTransforms: [i18nTemplateTransform] },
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
      // Bouton « Continuer avec Google » : NUXT_PUBLIC_GOOGLE_LOGIN=true une fois les identifiants OAuth configurés dans l'API
      googleLogin: false,
      // Balise Google Ads : NUXT_PUBLIC_GOOGLE_ADS_ID (« AW-… ») et NUXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL
      // (libellé de la conversion « réservation »). Vides : aucune balise chargée, aucun choix proposé.
      googleAdsId: "",
      googleAdsConversionLabel: "",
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
