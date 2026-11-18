<script setup lang="ts">
const { prices } = usePrice();
const { booking } = useBooking();
const router = useRouter();

// Pré-sélectionne le type de course dans le formulaire de réservation
const reserve = (sectionId: string) => {
  booking.value.type = sectionId === "disposal" ? "duration" : "distance";
  router.push("/booking");
};

type Offer = { title: string; amount: number; image: string; imageAlt: string; caption?: string };

const airportImages = ["/images/pricing/airport-1.webp", "/images/pricing/airport-2.webp", "/images/pricing/airport-3.webp"];
const trainStationImages = [
  "/images/pricing/train-station-1.webp",
  "/images/pricing/train-station-2.webp",
  "/images/pricing/train-station-3.webp",
];
const disposalImages = ["/images/pricing/disposal-1.webp", "/images/pricing/disposal-2.webp", "/images/pricing/disposal-3.webp"];

const toFixedRaceOffers = (races: any[] | undefined, images: string[]): Offer[] =>
  (races ?? []).map((race, index) => ({
    title: raceLabel(race),
    amount: Number(race.amount),
    image: images[index % images.length]!,
    imageAlt: `Forfait ${race.from_location} - ${race.to_location}`,
  }));

const durationLabel = (hours: number) => {
  if (hours === 1) return "1 heure";
  if (hours === 4) return "Demi-journée · 4 h";
  if (hours === 8) return "Journée complète · 8 h";
  return `${hours} heures`;
};

// Mise à disposition : barème horaire configuré dans l'administration (le même que celui facturé)
const disposalOffers = computed<Offer[]>(() =>
  [...(prices.value?.setting_prices?.price_duration_scales ?? [])]
    .sort((a: any, b: any) => Number(a.hour) - Number(b.hour))
    .map((scale: any, index: number) => ({
      title: durationLabel(Number(scale.hour)),
      amount: Number(scale.amount),
      image: disposalImages[index % disposalImages.length]!,
      imageAlt: "Mise à disposition d'un chauffeur moto",
    }))
);

const sections = computed(() =>
  [
    {
      id: "airport",
      eyebrow: "Move aéroport",
      title: "Taxi moto vers les aéroports",
      text: "Un trajet sûr et fiable vers l'aéroport, avec un forfait connu à l'avance.",
      offers: toFixedRaceOffers(prices.value?.airport_prices, airportImages),
    },
    {
      id: "train-station",
      eyebrow: "Move gare",
      title: "Taxi moto vers les gares",
      text: "Un transport sécurisé et ponctuel jusqu'à votre gare de départ.",
      offers: toFixedRaceOffers(prices.value?.train_station_prices, trainStationImages),
    },
    {
      id: "disposal",
      eyebrow: "À l'heure",
      title: "Mise à disposition d'un taxi moto",
      text: "Un chauffeur à votre disposition. Tarifs valables sur les 2 premières couronnes.",
      offers: disposalOffers.value,
    },
  ].filter((section) => section.offers.length > 0)
);

// Barre d'ancres collante : sections réellement affichées + informations utiles
const ANCHOR_LABELS: Record<string, string> = {
  airport: "Aéroports",
  "train-station": "Gares",
  disposal: "Mise à disposition",
};

const anchors = computed(() => [
  ...sections.value.map((section) => ({ id: section.id, label: ANCHOR_LABELS[section.id] ?? section.eyebrow })),
  { id: "informations", label: "Informations utiles" },
]);

// Section visible mise en évidence dans la barre (observateur léger, sans écoute du défilement)
const activeAnchor = ref<string | null>(null);
let anchorObserver: IntersectionObserver | null = null;

const observeAnchors = () => {
  anchorObserver?.disconnect();
  anchorObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) activeAnchor.value = entry.target.id;
      }
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  anchors.value.forEach(({ id }) => {
    const element = document.getElementById(id);
    if (element) anchorObserver?.observe(element);
  });
};

onMounted(() => nextTick(observeAnchors));
watch(anchors, () => nextTick(observeAnchors));
onBeforeUnmount(() => anchorObserver?.disconnect());

// Données structurées : catalogue des offres réelles (prix HT, TVA ajoutée au devis)
useHead({
  script: [
    {
      type: "application/ld+json",
      key: "offer-catalog",
      innerHTML: computed(() =>
        JSON.stringify({
          "@context": "https://schema.org",
          "@type": "OfferCatalog",
          name: "Tarifs Move Taxi Moto",
          itemListElement: sections.value.flatMap((section) =>
            section.offers.map((offer) => ({
              "@type": "Offer",
              name: offer.title,
              itemOffered: {
                "@type": "Service",
                name: offer.title,
                serviceType: "Taxi moto",
                provider: { "@id": "https://www.movetaxi.fr/#organization" },
              },
              category: section.title,
              priceSpecification: {
                "@type": "PriceSpecification",
                minPrice: offer.amount,
                priceCurrency: "EUR",
                valueAddedTaxIncluded: false,
              },
              offeredBy: { "@id": "https://www.movetaxi.fr/#organization" },
            }))
          ),
        })
      ),
    },
  ],
});
</script>

<template>
  <nav v-if="sections.length" class="pricing-anchors" aria-label="Sections de la page tarifs">
    <v-container class="pricing-anchors__inner">
      <a
        v-for="anchor in anchors"
        :key="anchor.id"
        :href="`#${anchor.id}`"
        class="pricing-anchors__link"
        :class="{ 'pricing-anchors__link--active': activeAnchor === anchor.id }"
        :aria-current="activeAnchor === anchor.id ? 'location' : undefined"
      >
        {{ anchor.label }}
      </a>
    </v-container>
  </nav>
  <section
    v-for="(section, sectionIndex) in sections"
    :id="section.id"
    :key="section.id"
    class="section offers"
    :class="{ 'section--sand': sectionIndex % 2 === 1 }"
  >
    <!-- Texte à gauche (collant sur grand écran), cartes à droite : pas de vide quand il y a peu de forfaits -->
    <v-container class="offers__layout">
      <div v-reveal class="offers__intro">
        <p class="eyebrow">{{ section.eyebrow }}</p>
        <h2 class="title">{{ section.title }}</h2>
        <p class="lead">{{ section.text }}</p>
        <v-btn class="btn btn-primary offers__cta" flat append-icon="mdi-arrow-right" @click="reserve(section.id)">
          {{ section.id === "disposal" ? "Réserver une mise à disposition" : "Réserver une course" }}
        </v-btn>
      </div>
      <ul class="offers__grid">
        <li v-for="(offer, index) in section.offers" :key="offer.title" v-reveal="index * 100">
          <PricingPriceCard v-bind="offer" />
        </li>
      </ul>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
// Barre d'ancres collée sous l'en-tête (80 px)
.pricing-anchors {
  position: sticky;
  top: 80px;
  z-index: 6;
  border-bottom: 1px solid var(--color-border);
  background: rgba(250, 247, 244, 0.94);
  backdrop-filter: saturate(140%) blur(8px);
}

.pricing-anchors__inner {
  display: flex;
  gap: var(--space-1);
  padding-block: 6px;
  overflow-x: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
}

.pricing-anchors__link {
  position: relative;
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 14px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-muted);
  transition:
    color var(--duration) var(--ease-out),
    background-color var(--duration) var(--ease-out);

  // Point d'étape (signature point – route – point)
  &::before {
    content: "";
    width: 6px;
    height: 6px;
    border: 1px solid var(--color-accent);
    border-radius: 50%;
    transition: background-color var(--duration) var(--ease-out);
  }

  &:hover {
    color: var(--color-brand);
  }
}

.pricing-anchors__link--active {
  color: var(--color-brand);
  background: #fff;
  box-shadow: inset 0 0 0 1px var(--color-border);

  &::before {
    border-color: var(--color-brand);
    background: var(--color-brand);
  }
}

// Les sections ancrées s'arrêtent sous l'en-tête et la barre d'ancres
.offers {
  scroll-margin-top: 140px;
}

.offers__layout {
  display: grid;
  gap: var(--space-6);

  @media (min-width: 1024px) {
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.4fr);
    gap: var(--space-8);
    align-items: start;
  }
}

.offers__intro {
  .lead {
    margin-top: var(--space-3);
  }

  @media (min-width: 1024px) {
    position: sticky;
    top: 112px;
  }
}

.offers__cta {
  margin-top: var(--space-4);
}

.offers__grid {
  display: grid;
  gap: var(--space-3);

  @media (min-width: 600px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
