<script setup lang="ts">
type Props = {
  title: string;
  // Service à ne pas proposer (la page sur laquelle on se trouve)
  exclude?: string;
};

const props = defineProps<Props>();

// Repères réels (forfaits et barème de l’administration) : prix d’appel et lieux desservis sur chaque carte
const { airportFrom, stationFrom, disposalFrom, airportPlaces, stationPlaces, durationRange } = usePriceHighlights();

const services = computed(() => [
  {
    title: "Move aéroport",
    icon: "mdi-airplane",
    description:
      "Besoin d’un transport sûr et fiable vers l’aéroport\u00A0? Des forfaits connus à l’avance et des chauffeurs expérimentés.",
    from: airportFrom.value,
    places: airportPlaces.value,
    image: "/images/home/taxi-moto-aeroport-roissy-cdg.webp",
    alt: "Taxi moto Move garé devant le terminal 2 de l’aéroport Roissy-Charles de Gaulle",
    to: "/pricing#airport",
  },
  {
    title: "Move gare",
    icon: "mdi-train",
    description:
      "Un transport sécurisé et ponctuel jusqu’à votre gare de départ, avec un forfait connu à l’avance.",
    from: stationFrom.value,
    places: stationPlaces.value,
    image: "/images/home/taxi-moto-gare-de-l-est.webp",
    alt: "Goldwing Move Taxi Moto devant la gare de l’Est, à Paris",
    to: "/pricing#train-station",
  },
  {
    title: "Mise à disposition",
    icon: "mdi-timer-sand",
    description:
      "Un chauffeur moto à votre disposition, réservé à l’heure, pour enchaîner vos déplacements.",
    from: disposalFrom.value,
    places: durationRange.value
      ? [`De ${durationRange.value.min}\u00A0h à ${durationRange.value.max}\u00A0h`, "Sur les 2 premières couronnes"]
      : [],
    image: "/images/home/taxi-moto-quartier-affaires.webp",
    alt: "Taxi moto Move en attente au pied d’une tour de bureaux",
    to: "/mise-a-disposition-taxi-moto",
  },
].filter((service) => service.to !== props.exclude));
</script>

<template>
  <section class="section move-proposal">
    <v-container>
      <div v-reveal class="move-proposal__header">
        <p class="eyebrow">Ce que nous proposons</p>
        <h2 class="title">{{ title }}</h2>
      </div>
      <ul class="move-proposal__grid">
        <li v-for="(service, index) in services" :key="service.title" v-reveal="index * 120">
          <NuxtLink :to="service.to" class="service-card">
            <NuxtImg
              class="service-card__image"
              :src="service.image"
              :alt="service.alt"
              width="960"
              height="1248"
              format="webp"
              sizes="xs:100vw md:33vw lg:414px"
              loading="lazy"
            />
            <!-- En tête de carte : pictogramme du service et prix d’appel réel -->
            <div class="service-card__top">
              <span class="service-card__badge" aria-hidden="true">
                <v-icon :icon="service.icon" size="20" />
              </span>
              <span v-if="service.from" class="service-card__price">
                <span class="service-card__price-from">dès</span>
                {{ formatEuros(service.from) }}
                <span class="service-card__price-tax">TTC</span>
              </span>
            </div>
            <div class="service-card__body">
              <h3 class="service-card__title">{{ service.title }}</h3>
              <p class="service-card__text">{{ service.description }}</p>
              <!-- Lieux desservis (forfaits) ou plage horaire (mise à disposition) -->
              <ul v-if="service.places.length" class="service-card__places">
                <li v-for="place in service.places" :key="place">{{ place }}</li>
              </ul>
              <span class="service-card__link">
                Voir les tarifs
                <v-icon icon="mdi-arrow-right" size="18" aria-hidden="true" />
              </span>
            </div>
          </NuxtLink>
        </li>
      </ul>
    </v-container>
  </section>
</template>

<style lang="scss">
.move-proposal__header {
  margin-bottom: var(--space-6);
}

.move-proposal__grid {
  display: grid;
  gap: var(--space-3);

  @media (min-width: 840px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.service-card {
  position: relative;
  display: block;
  overflow: hidden;
  aspect-ratio: 4 / 5.2;
  border-radius: var(--radius-lg);
  color: #fff;
  box-shadow: var(--shadow-card);

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    // Voile renforcé : texte blanc ≥ 4,5:1 même sur les zones claires des photos
    background: linear-gradient(180deg, rgba(22, 19, 15, 0.35) 0%, rgba(22, 19, 15, 0) 22%, rgba(22, 19, 15, 0.72) 48%, rgba(22, 19, 15, 0.96) 100%);
  }

  .service-card__image {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    max-width: none;
    object-fit: cover;
    transition: transform 600ms var(--ease-out);
  }

  .service-card__body {
    position: absolute;
    inset: auto 0 0;
    z-index: 1;
    padding: var(--space-4);
  }

  .service-card__title {
    font-size: 28px;
    line-height: 1.2;
    color: #fff;
  }

  .service-card__text {
    margin-top: var(--space-1);
    font-size: 15px;
    font-weight: 400;
    line-height: 1.6;
    color: rgba(255, 255, 255, 0.88);
  }

  .service-card__link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-top: var(--space-2);
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #fff;

    .v-icon {
      transition: transform var(--duration) var(--ease-out);
    }
  }

  &:hover,
  &:focus-visible {
    .service-card__image {
      transform: scale(1.05);
    }

    .service-card__link .v-icon {
      transform: translateX(4px);
    }
  }
}
// En-tête de carte : pastille pictogramme à gauche, prix d'appel à droite
.service-card__top {
  position: absolute;
  inset: var(--space-3) var(--space-3) auto;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-1);
}

.service-card__badge {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 50%;
  background: rgba(22, 19, 15, 0.45);
  backdrop-filter: blur(6px);
  color: #fff;
}

.service-card__price {
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
  padding: 7px 14px;
  border-radius: 999px;
  background: rgba(250, 247, 244, 0.95);
  color: var(--color-brand);
  font-family: var(--font-display);
  font-size: 20px;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  box-shadow: 0 4px 14px rgba(22, 19, 15, 0.18);
}

.service-card__price-from,
.service-card__price-tax {
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

// Lieux desservis : séparés par un point doré (signature point – route – point)
.service-card__places {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 16px;
  margin: var(--space-2) 0 0;
  padding: var(--space-2) 0 0;
  border-top: 1px solid rgba(255, 255, 255, 0.22);
  list-style: none;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: rgba(255, 255, 255, 0.92);

  // Un point doré devant chaque lieu : jamais de séparateur orphelin en début de ligne
  li::before {
    content: "";
    display: inline-block;
    width: 4px;
    height: 4px;
    margin: 0 8px 2px 0;
    border-radius: 50%;
    background: var(--color-accent);
    vertical-align: middle;
  }
}
</style>
