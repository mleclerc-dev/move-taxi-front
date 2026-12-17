<script setup lang="ts">
// Exemples de trajets donnés par le client (prix TTC au tarif de base)
const { prices } = usePrice();
const { $isEnglish } = useNuxtApp();
const trips = computed(() =>
  listPopularTrips(prices.value).map((trip) => ({
    ...trip,
    to: tripPlace(trip.to, trip.to_en, $isEnglish),
    origin: trip.from ? tripPlace(trip.from, trip.from_en, $isEnglish) : "Trajet dans",
    price: formatEuros(trip.amount),
    link: trip.path ?? "/booking",
  }))
);
</script>

<template>
  <section id="exemples" class="section trip-examples">
    <v-container>
      <div v-reveal class="trip-examples__header">
        <p class="eyebrow">Exemples de trajets</p>
        <h2 class="title">Combien coûte votre trajet&nbsp;?</h2>
        <p class="lead">
          Quelques trajets fréquents, au tarif de base en semaine et en journée. Le montant exact s’affiche avant de confirmer.
        </p>
      </div>
      <ul class="trip-examples__list">
        <li v-for="(trip, index) in trips" :key="`${trip.origin}-${trip.to}`" v-reveal="index * 60">
          <NuxtLink :to="trip.link" class="trip-example">
            <span class="trip-example__route">
              <span class="trip-example__from">{{ trip.origin }}</span>
              <span class="trip-example__to">{{ trip.to }}</span>
            </span>
            <span class="trip-example__price"><strong>{{ trip.price }}</strong> TTC</span>
          </NuxtLink>
        </li>
        <li v-reveal="420">
          <NuxtLink to="/booking" class="trip-example trip-example--cta">
            <span class="trip-example__cta-title">Un autre trajet&nbsp;?</span>
            <span class="trip-example__cta-link">
              Estimer mon prix
              <v-icon icon="mdi-arrow-right" size="16" aria-hidden="true" />
            </span>
          </NuxtLink>
        </li>
      </ul>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
// Section collée à la précédente (même fond) : l’ancre compense seulement l’en-tête et la barre d’ancres
.trip-examples {
  scroll-margin-top: calc(57px + var(--space-2));

  @media (min-width: 840px) {
    scroll-margin-top: calc(73px + var(--space-2));
  }
}

.trip-examples__header {
  margin-bottom: var(--space-4);

  .lead {
    margin-top: var(--space-2);
  }
}

.trip-examples__list {
  display: grid;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;

  @media (min-width: 600px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.trip-example {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--space-2);
  height: 100%;
  min-height: 136px;
  padding: 20px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: #fff;
  color: inherit;
  text-decoration: none;
  transition:
    transform var(--duration) var(--ease-out),
    box-shadow var(--duration) var(--ease-out),
    border-color var(--duration) var(--ease-out);

  &:hover {
    transform: translateY(-3px);
    border-color: var(--color-accent);
    box-shadow: var(--shadow-card);
  }
}

.trip-example__route {
  display: grid;
  gap: 4px;
  padding-left: 20px;
}

.trip-example__from,
.trip-example__to {
  position: relative;

  &::before {
    content: "";
    position: absolute;
    left: -20px;
    width: 9px;
    height: 9px;
    border-radius: 50%;
  }
}

.trip-example__from {
  font-size: 12px;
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
    top: 14px;
    bottom: -12px;
    left: -16px;
    border-left: 1px dashed var(--color-accent);
  }
}

.trip-example__to {
  font-family: var(--font-display);
  font-size: 20px;
  line-height: 26px;
  color: var(--color-text);

  &::before {
    top: 8px;
    background: var(--color-brand);
  }
}

.trip-example__price {
  display: flex;
  align-items: baseline;
  gap: 6px;
  font-size: 12px;
  letter-spacing: 0.06em;
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;

  strong {
    font-family: var(--font-display);
    font-size: 26px;
    font-weight: 400;
    letter-spacing: 0;
    line-height: 1;
    color: var(--color-brand);
  }
}

.trip-example--cta {
  border-color: var(--color-brand);
  background: var(--color-brand);
  color: #fff;

  &:hover {
    border-color: var(--color-brand-hover);
    background: var(--color-brand-hover);
  }
}

.trip-example__cta-title {
  font-family: var(--font-display);
  font-size: 20px;
  line-height: 26px;
}

.trip-example__cta-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
</style>
