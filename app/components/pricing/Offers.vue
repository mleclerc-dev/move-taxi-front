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
    title: `${race.from_location} → ${race.to_location}`,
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
