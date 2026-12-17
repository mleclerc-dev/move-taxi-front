<script setup lang="ts">
const route = useRoute();

const SITE_URL = "https://www.movetaxi.fr";
const SITE_NAME = "Move Taxi Moto";
const DEFAULT_DESCRIPTION =
  "Service de taxi moto à Paris et en Île-de-France : aéroports, gares et mise à disposition, avec des tarifs connus dès la réservation.";
const OG_IMAGE = `${SITE_URL}/images/og-image.jpg`;

// URL canonique réactive (mise à jour à chaque navigation)
// Langues : attribut lang et liens hreflang (français, anglais, x-default)
const localeHead = useLocaleHead({ seo: true });
const alternateLinks = computed(() => (localeHead.value.link ?? []).filter((link) => link.rel === "alternate"));

const canonicalUrl = computed(() => `${SITE_URL}${route.path === "/" ? "/" : route.path.replace(/\/$/, "")}`);

useHead({
  htmlAttrs: { lang: computed(() => localeHead.value.htmlAttrs?.lang ?? "fr") },
  titleTemplate: (title) => (title && title !== SITE_NAME ? `${title} | ${SITE_NAME}` : `${SITE_NAME} : taxi moto à Paris`),
  link: [
    { rel: "icon", href: "/favicon.ico" },
    { rel: "apple-touch-icon", href: "/icons/apple-touch-icon-180x180.png" },
    { rel: "canonical", href: canonicalUrl },
  ],
});

useHead(() => ({ link: alternateLinks.value }));

useSeoMeta({
  description: DEFAULT_DESCRIPTION,
  ogSiteName: SITE_NAME,
  ogType: "website",
  ogLocale: "fr_FR",
  ogUrl: canonicalUrl,
  ogImage: OG_IMAGE,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: "Passager et chauffeur Move Taxi Moto sur un boulevard parisien",
  twitterCard: "summary_large_image",
  twitterImage: OG_IMAGE,
  themeColor: "#571019",
  mobileWebAppCapable: "yes",
  appleMobileWebAppCapable: "yes",
  appleMobileWebAppStatusBarStyle: "black-translucent",
  appleMobileWebAppTitle: "Move Taxi",
});

// Données structurées : site (nom affiché par Google) et service de taxi local (informations publiées sur le site)
useHead({
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        alternateName: "Move Taxi",
        url: SITE_URL,
        inLanguage: "fr-FR",
        publisher: { "@id": `${SITE_URL}/#organization` },
      }),
    },
    {
      type: "application/ld+json",
      // L’entreprise est un LocalBusiness (éditeur du site, coordonnées) ; le TaxiService décrit le service
      // et la désigne comme prestataire. Nom, adresse et téléphone identiques à la fiche Google (utils/business.ts).
      // Horaires : ceux affichés sur le site, à confirmer avec la fiche Google.
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "LocalBusiness",
            "@id": `${SITE_URL}/#organization`,
            name: SITE_NAME,
            alternateName: "Move Taxi",
            url: SITE_URL,
            logo: `${SITE_URL}/images/logo.png`,
            // Photos réelles des courses (mêmes visuels que la fiche Google et le site)
            image: [
              OG_IMAGE,
              `${SITE_URL}/images/home/taxi-moto-aeroport-roissy-cdg.webp`,
              `${SITE_URL}/images/gallery/opera-garnier.webp`,
              `${SITE_URL}/images/gallery/invalides.webp`,
            ],
            description: DEFAULT_DESCRIPTION,
            telephone: "+33681937825",
            priceRange: "€€",
            address: { "@type": "PostalAddress", ...BUSINESS_ADDRESS },
            geo: { "@type": "GeoCoordinates", latitude: GOOGLE_BUSINESS.latitude, longitude: GOOGLE_BUSINESS.longitude },
            hasMap: GOOGLE_BUSINESS.mapsUrl,
            areaServed: [
              { "@type": "City", name: "Paris" },
              { "@type": "AdministrativeArea", name: "Île-de-France" },
            ],
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                opens: "07:00",
                closes: "20:00",
              },
            ],
            sameAs: [
              GOOGLE_BUSINESS.mapsUrl,
              "https://www.linkedin.com/company/move-taxi-moto/",
              "https://instagram.com/move_taximoto",
            ],
          },
          {
            "@type": "TaxiService",
            "@id": `${SITE_URL}/#service`,
            name: "Taxi moto à Paris et en Île-de-France",
            serviceType: "Taxi moto",
            url: SITE_URL,
            provider: { "@id": `${SITE_URL}/#organization` },
            areaServed: [
              { "@type": "City", name: "Paris" },
              { "@type": "AdministrativeArea", name: "Île-de-France" },
            ],
          },
        ],
      }),
    },
  ],
});

const init = async () => {
  const { fetchQuestions } = useQuestion();
  const { fetchReviews } = useReview();
  const { fetchPrices } = usePrice();

  // Une donnée secondaire indisponible (FAQ, avis, tarifs) ne doit pas faire échouer toute la page
  const results = await Promise.allSettled([fetchQuestions(), fetchReviews(), fetchPrices()]);

  results
    .filter((result): result is PromiseRejectedResult => result.status === "rejected")
    .forEach((result) => console.error("[init] Données publiques indisponibles :", result.reason?.message ?? result.reason));
};

// Exécuté une seule fois côté serveur : l’état (useState) est transmis au client via le payload,
// ce qui évite un second appel API à l’hydratation et les réponses envoyées avant la fin des requêtes.
await callOnce("app-init", init);
</script>

<template>
  <NuxtPwaManifest />
  <!-- Navigation entre pages : fin filet bordeaux → doré, la signature « route » -->
  <NuxtLoadingIndicator color="linear-gradient(90deg, #571019, #b08d57)" :height="2" :throttle="120" />
  <!-- Les layouts fournissent déjà le <v-app> : pas de second niveau ici -->
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <SharedConsentBanner />
</template>

<style lang="scss">
@import "~/assets/scss/main.scss";
</style>
