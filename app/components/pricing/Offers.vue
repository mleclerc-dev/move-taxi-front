<script setup lang="ts">
const { prices } = usePrice();
const { booking } = useBooking();
const router = useRouter();

// Pré-sélectionne le type de course dans le formulaire de réservation
const reserve = (sectionId: string) => {
  booking.value.type = sectionId === "disposal" ? "duration" : "distance";
  router.push("/booking");
};

// Tableau des tarifs compact : une ligne par forfait (trajet → prix), une tuile par durée.
// Une seule photo par section, plutôt qu’une photo répétée sur chaque carte.
type Offer = {
  title: string;
  amount: number;
  from?: string;
  to?: string;
  hours?: number;
  badge?: string;
  hourly?: number;
  path?: string;
};

const toFixedRaceOffers = (races: any[] | undefined): Offer[] =>
  (races ?? []).map((race) => ({
    title: raceLabel(race),
    amount: Number(race.amount),
    from: race.from_location,
    to: race.to_location,
    // Page dédiée au forfait (/taxi-moto-…) : détail des prix, déroulé, FAQ
    path: racePagePath(race) ?? "/booking",
  }));

const DURATION_BADGES: Record<number, string> = { 4: "Demi-journée", 8: "Journée" };

// Mise à disposition : barème horaire configuré dans l’administration (le même que celui facturé)
const disposalOffers = computed<Offer[]>(() =>
  [...(prices.value?.setting_prices?.price_duration_scales ?? [])]
    .sort((a: any, b: any) => Number(a.hour) - Number(b.hour))
    .map((scale: any) => {
      const hours = Number(scale.hour);
      const amount = Number(scale.amount);
      return {
        title: `Mise à disposition ${hours} h`,
        amount,
        hours,
        badge: DURATION_BADGES[hours],
        hourly: hours > 1 ? amount / hours : undefined,
      };
    })
);

const sections = computed(() =>
  [
    {
      id: "airport",
      kind: "routes" as const,
      eyebrow: "Move aéroport",
      title: "Taxi moto vers les aéroports",
      text: "Un trajet sûr et fiable vers l’aéroport, avec un forfait connu à l’avance.",
      images: [
        { src: "/images/pricing/aeroport-roissy-cdg-terminal-2.webp", retina: "/images/pricing/aeroport-roissy-cdg-terminal-2@2x.webp", alt: "Taxi moto Move devant le terminal 2 de Roissy-Charles de Gaulle" },
        { src: "/images/pricing/aeroport-orly.webp", retina: "/images/pricing/aeroport-orly@2x.webp", alt: "Taxis motos Move à la dépose de l’aéroport d’Orly" },
        { src: "/images/pricing/airport-3.webp", alt: "Musée de l’Air et de l’Espace, aéroport du Bourget" },
      ],
      offers: toFixedRaceOffers(prices.value?.airport_prices),
    },
    {
      id: "train-station",
      kind: "routes" as const,
      eyebrow: "Move gare",
      title: "Taxi moto vers les gares",
      text: "Un transport sécurisé et ponctuel jusqu’à votre gare de départ.",
      images: [
        { src: "/images/pricing/gare-de-l-est.webp", retina: "/images/pricing/gare-de-l-est@2x.webp", alt: "Taxi moto Move devant la gare de l’Est" },
        { src: "/images/pricing/train-station-2.webp", alt: "Gare de Lyon et sa tour de l’horloge" },
        { src: "/images/pricing/train-station-3.webp", alt: "Quartier Montparnasse et sa tour" },
      ],
      offers: toFixedRaceOffers(prices.value?.train_station_prices),
    },
    {
      id: "disposal",
      kind: "hours" as const,
      eyebrow: "À l’heure",
      title: "Mise à disposition d’un taxi moto",
      text: "Un chauffeur à votre disposition. Tarifs valables sur les 2 premières couronnes.",
      images: [
        { src: "/images/pricing/disposal-1.webp", alt: "Taxi moto place de l’Étoile" },
        { src: "/images/pricing/quartier-opera.webp", retina: "/images/pricing/quartier-opera@2x.webp", alt: "Taxi moto Move face à l’Opéra Garnier" },
        { src: "/images/pricing/disposal-3.webp", alt: "Taxi moto sur un pont parisien" },
      ],
      offers: disposalOffers.value,
    },
  ].filter((section) => section.offers.length > 0)
);

const euros = (amount: number) =>
  amount.toLocaleString("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  });

// Barre d’ancres collante : sections réellement affichées + informations utiles
const ANCHOR_LABELS: Record<string, string> = {
  airport: "Aéroports",
  "train-station": "Gares",
  disposal: "Mise à disposition",
};

const anchors = computed(() => [
  ...sections.value.map((section) => ({ id: section.id, label: ANCHOR_LABELS[section.id] ?? section.eyebrow })),
  { id: "exemples", label: "Exemples de trajets" },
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

// Données structurées : catalogue des offres réelles (prix TTC)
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
                valueAddedTaxIncluded: true,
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
    <!-- Texte et photo à gauche, tableau des tarifs à droite : tout un service tient sur un écran -->
    <v-container class="offers__layout" :class="{ 'offers__layout--reverse': sectionIndex % 2 === 1 }">
      <div v-reveal class="offers__intro">
        <p class="eyebrow">{{ section.eyebrow }}</p>
        <h2 class="title">{{ section.title }}</h2>
        <p class="lead">{{ section.text }}</p>
        <v-btn class="btn btn-primary offers__cta" flat append-icon="mdi-arrow-right" @click="reserve(section.id)">
          {{ section.id === "disposal" ? "Réserver une mise à disposition" : "Réserver une course" }}
        </v-btn>
        <NuxtLink v-if="section.id === 'disposal'" to="/mise-a-disposition-taxi-moto" class="offers__more link-trace">
          Tout savoir sur la mise à disposition
        </NuxtLink>
      </div>

      <!-- Carte des tarifs : bandeau photo, puis une ligne par forfait ou une tuile par durée -->
      <div v-reveal="100" class="fare-panel">
        <!-- Trois vignettes au format natif des photos (416 × 257) : ni recadrage ni agrandissement,
             fichiers servis tels quels (déjà en WebP, pas de seconde compression) ;
             les photos Move ont en plus une version ×2 pour les écrans haute densité -->
        <div class="fare-panel__media">
          <img
            v-for="image in section.images"
            :key="image.src"
            :src="image.src"
            :srcset="image.retina ? `${image.src} 1x, ${image.retina} 2x` : undefined"
            :alt="image.alt"
            width="416"
            height="257"
            loading="lazy"
            decoding="async"
          />
        </div>
        <ul v-if="section.kind === 'routes'" class="fare-board" :aria-label="`Forfaits ${section.eyebrow}`">
          <li v-for="(offer, index) in section.offers" :key="offer.title" :style="{ '--row': index }">
            <NuxtLink :to="offer.path!" class="fare-row" :class="{ 'fare-row--station': section.id === 'train-station' }">
            <!-- Mini-itinéraire vertical : départ (anneau doré), arrivée (point bordeaux), reliés en pointillé -->
            <span class="fare-row__route">
              <span class="fare-row__stop fare-row__stop--from">
                <span class="d-sr-only">De</span>
                {{ offer.from }}
              </span>
              <span class="fare-row__stop fare-row__stop--to">
                <span class="d-sr-only">{{ "à" }}</span>
                {{ offer.to }}
              </span>
            </span>
            <span class="fare-row__price">
              <span class="fare-row__label">Forfait</span>
              <span class="fare-row__amount">{{ euros(offer.amount) }}</span>
              <span class="fare-row__tax">TTC</span>
              <v-icon class="fare-row__go" icon="mdi-arrow-right" size="18" aria-hidden="true" />
            </span>
            </NuxtLink>
          </li>
        </ul>

        <!-- Mise à disposition : barème horaire en tuiles -->
        <ul v-else class="fare-scale" aria-label="Barème de la mise à disposition">
          <li
            v-for="(offer, index) in section.offers"
            :key="offer.title"
            class="fare-tile"
            :class="{ 'fare-tile--highlight': offer.badge }"
            :style="{ '--row': index }"
          >
            <span v-if="offer.badge" class="fare-tile__badge">{{ offer.badge }}</span>
            <span class="fare-tile__hours">{{ offer.hours }}&nbsp;h</span>
            <span class="fare-tile__amount">{{ euros(offer.amount) }} <span class="fare-tile__tax">TTC</span></span>
            <span v-if="offer.hourly" class="fare-tile__hourly">soit {{ euros(Math.round(offer.hourly * 100) / 100) }}/h</span>
            <span v-else class="fare-tile__hourly">tarif de base</span>
          </li>
        </ul>
      </div>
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

// Ordinateur : barre plus présente, onglets répartis sur toute la largeur du contenu
@media (min-width: 840px) {
  .pricing-anchors__inner {
    gap: var(--space-2);
    padding-block: 10px;
  }

  .pricing-anchors__link {
    flex: 1 1 0;
    justify-content: center;
    min-height: 52px;
    font-size: 16px;
    gap: 10px;

    &::before {
      width: 8px;
      height: 8px;
    }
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

// Arrivée d'une ancre : le titre de la section se cale juste sous la barre d'ancres.
// <html> réserve déjà 96 px (en-tête, scroll-padding-top) : on n'ajoute que la hauteur de la barre (57 px)
// et un petit espace, moins la marge haute de la section (sinon le titre arrive très bas).
.offers {
  scroll-margin-top: calc(57px + var(--space-2) - var(--section-padding));
}

.offers__layout {
  display: grid;
  gap: var(--space-4);

  @media (min-width: 1024px) {
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
    gap: var(--space-8);
    // Alignés en haut : le titre arrive au même endroit quelle que soit la section ciblée par la barre
    align-items: start;

    // Une section sur deux : tableau à gauche, pour rythmer la page
    &.offers__layout--reverse > .offers__intro {
      order: 2;
    }
  }
}

.offers__intro {
  .lead {
    margin-top: var(--space-3);
  }
}

.offers__cta {
  margin-top: var(--space-3);
  max-width: 100%;
  height: auto !important;
  min-height: 48px;
  white-space: normal;
}

// Carte des tarifs : bandeau photo étroit en tête, puis les prix
.fare-panel {
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: #fff;
  box-shadow: var(--shadow-card);
}

.fare-panel__media {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2px;
  // Les vignettes ne dépassent jamais la largeur de leur fichier (416 px) : pas d'agrandissement
  max-width: calc(3 * 416px + 4px);

  img {
    width: 100%;
    height: auto;
    aspect-ratio: 416 / 257;
    object-fit: cover;
  }
}

// Tableau des forfaits
.fare-board {
  margin: 0;
  padding: 0;
  list-style: none;
}

.fare-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px var(--space-3);
  padding: 20px var(--space-3);
  color: inherit;
  transition: background-color var(--duration) var(--ease-out);

  li + li > & {
    border-top: 1px solid var(--color-border);
  }

  &:hover {
    background: var(--color-cream);

    .fare-row__go {
      transform: translateX(4px);
    }
  }

  &:focus-visible {
    outline-offset: -3px;
  }

  @media (min-width: 600px) {
    flex-wrap: nowrap;
    padding: 24px var(--space-4);
  }
}

.fare-row__route {
  display: grid;
  flex: 1;
  gap: 6px;
  min-width: 0;
  padding-left: 22px;
}

.fare-row__stop {
  position: relative;

  // Repère de l'arrêt, centré sur la première ligne de texte
  &::before {
    content: "";
    position: absolute;
    left: -22px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
  }
}

// Départ : petites capitales, anneau doré, et le pointillé qui descend vers l'arrivée
.fare-row__stop--from {
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text-muted);

  &::before {
    top: 4px;
    border: 1.5px solid var(--color-accent);
    background: #fff;
  }

  &::after {
    content: "";
    position: absolute;
    top: 15px;
    // Jusqu'au point d'arrivée : espace entre les arrêts (6 px) + haut du point d'arrivée (9 px)
    bottom: -15px;
    left: -17.5px;
    border-left: 1px dashed var(--color-accent);
  }
}

// Arrivée : nom en grand, point bordeaux
.fare-row__stop--to {
  font-family: var(--font-display);
  font-size: 22px;
  line-height: 28px;
  color: var(--color-text);

  &::before {
    top: 9px;
    background: var(--color-brand);
    box-shadow: 0 0 0 3px var(--color-brand-soft);
  }
}


// Gares : le nom de la gare passe en avant, la destination en petites capitales
.fare-row--station {
  .fare-row__stop--from {
    font-family: var(--font-display);
    font-size: 22px;
    font-weight: 400;
    line-height: 28px;
    letter-spacing: 0;
    text-transform: none;
    color: var(--color-text);

    &::before {
      top: 9px;
    }

    &::after {
      top: 20px;
      bottom: -10px;
    }
  }

  .fare-row__stop--to {
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 500;
    line-height: 18px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--color-text-muted);

    &::before {
      top: 4px;
    }
  }
}

.fare-row__price {
  display: flex;
  flex: none;
  align-items: baseline;
  gap: 8px;
  margin-left: auto;
  font-variant-numeric: tabular-nums;
}

.fare-row__label,
.fare-row__tax {
  font-size: 12px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.fare-row__amount {
  font-family: var(--font-display);
  font-size: 30px;
  line-height: 1;
  color: var(--color-brand);
}

// Barème de mise à disposition
.fare-scale {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin: 0;
  // Marge haute : place pour les pastilles « Demi-journée » / « Journée »
  padding: 28px 16px 16px;
  list-style: none;

  @media (min-width: 600px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    padding: 32px var(--space-3) var(--space-3);
  }
}

.fare-tile {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 18px 16px 16px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: #fff;
  font-variant-numeric: tabular-nums;
  transition:
    border-color var(--duration) var(--ease-out),
    box-shadow var(--duration) var(--ease-out);

  &:hover {
    border-color: var(--color-accent);
    box-shadow: var(--shadow-card);
  }
}

.fare-tile--highlight {
  border-color: var(--color-accent);
}

.fare-tile__badge {
  position: absolute;
  top: -10px;
  left: 14px;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--color-brand);
  color: #fff;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.04em;
}

.fare-tile__hours {
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.fare-tile__amount {
  font-family: var(--font-display);
  font-size: 26px;
  line-height: 1.1;
  color: var(--color-brand);
}

.fare-tile__tax {
  font-family: var(--font-sans);
  font-size: 12px;
  letter-spacing: 0.06em;
  color: var(--color-text-muted);
}

.fare-tile__hourly {
  font-size: 13px;
  color: var(--color-text-muted);
}
.fare-row__go {
  align-self: center;
  margin-left: 4px;
  color: var(--color-brand);
  transition: transform var(--duration) var(--ease-out);
}
// Apparition de la carte : le pointillé départ → arrivée se trace ligne après ligne,
// les tuiles horaires arrivent l'une après l'autre (neutralisé si animations réduites)
.fare-panel.reveal {
  .fare-row__stop--from::after {
    transform: scaleY(0);
    transform-origin: top center;
    transition: transform 600ms var(--ease-out) calc(350ms + var(--row, 0) * 140ms);
  }

  .fare-tile {
    opacity: 0;
    transform: translateY(12px);
    transition:
      opacity 450ms var(--ease-out) calc(250ms + var(--row, 0) * 60ms),
      transform 450ms var(--ease-out) calc(250ms + var(--row, 0) * 60ms),
      border-color var(--duration) var(--ease-out),
      box-shadow var(--duration) var(--ease-out);
  }

  &.is-visible {
    .fare-row__stop--from::after {
      transform: scaleY(1);
    }

    .fare-tile {
      opacity: 1;
      transform: none;
    }
  }
}

.offers__more {
  display: flex;
  width: fit-content;
  align-items: center;
  min-height: 44px;
  margin-top: var(--space-1);
  font-weight: 500;
  color: var(--color-brand);
}
</style>
