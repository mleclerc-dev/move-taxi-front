<script setup lang="ts">
// Trajets fréquents donnés par le client, prix TTC
const { prices } = usePrice();
const { $isEnglish } = useNuxtApp();
const destinations = computed(() =>
  listPopularTrips(prices.value).map((trip) => {
    const to = tripPlace(trip.to, trip.to_en, $isEnglish);
    const from = trip.from ? tripPlace(trip.from, trip.from_en, $isEnglish) : null;
    return {
      // « Paris vers CDG » / « Paris to CDG » : composé ici pour les trajets ajoutés dans l’administration
      label: from ? `${from} ${$isEnglish ? "to" : "vers"} ${to}` : to,
      price: formatEuros(trip.amount),
      to: trip.path ?? "/pricing#exemples",
    };
  })
);

// Liste dupliquée pour un défilement continu
const loop = computed(() => [...destinations.value, ...destinations.value]);
</script>

<template>
  <section class="destinations" aria-label="Exemples de trajets">
    <p class="destinations__label">Trajets</p>
    <div class="destinations__viewport">
      <ul class="destinations__track">
        <li
          v-for="(destination, index) in loop"
          :key="`${destination.label}-${index}`"
          :aria-hidden="index >= destinations.length"
        >
          <!-- Copie de la boucle : masquée aux lecteurs d’écran, donc hors de l’ordre de tabulation -->
          <NuxtLink :to="destination.to" class="destination" :tabindex="index >= destinations.length ? -1 : undefined">
            <span class="destination__route">{{ destination.label }}</span>
            <span class="destination__price">dès {{ destination.price }} TTC</span>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.destinations {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: 18px 0 18px var(--space-3);
  background: var(--color-brand);
  color: #fff;
  overflow: hidden;
}

.destinations__label {
  flex-shrink: 0;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.7);
}

.destinations__viewport {
  flex: 1;
  overflow: hidden;
  mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
}

.destinations__track {
  display: flex;
  gap: var(--space-6);
  width: max-content;
  animation: destinations-scroll 40s linear infinite;

  &:hover,
  &:focus-within {
    animation-play-state: paused;
  }
}

.destination {
  display: inline-flex;
  align-items: baseline;
  padding-block: 6px;
  gap: 12px;
  white-space: nowrap;

  &::before {
    content: "";
    align-self: center;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--color-accent);
  }
}

.destination__route {
  font-family: var(--font-display);
  font-size: 20px;
}

.destination__price {
  font-size: 14px;
  letter-spacing: 0.04em;
  color: rgba(255, 255, 255, 0.78);
  font-variant-numeric: tabular-nums;
}

@keyframes destinations-scroll {
  to {
    transform: translateX(-50%);
  }
}

// Animations réduites : liste fixe, sans la copie servant à la boucle, qui passe à la ligne
@media (prefers-reduced-motion: reduce) {
  .destinations {
    flex-wrap: wrap;
    gap: 8px var(--space-3);
    padding-right: var(--space-3);
  }

  .destinations__viewport {
    flex-basis: 100%;
    mask-image: none;

    @media (min-width: 840px) {
      flex-basis: 0;
    }
  }

  .destinations__track {
    animation: none;
    flex-wrap: wrap;
    justify-content: center;
    gap: 4px var(--space-4);
    width: auto;

    li[aria-hidden="true"] {
      display: none;
    }
  }
}
</style>
