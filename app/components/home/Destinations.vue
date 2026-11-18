<script setup lang="ts">
const { prices } = usePrice();

type Destination = { label: string; price: string; to: string };

const formatPrice = (amount: number | string) =>
  Number(amount).toLocaleString("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  });

// Forfaits publiés (aéroports et gares), issus de l’API
const destinations = computed<Destination[]>(() =>
  [...(prices.value?.airport_prices ?? []), ...(prices.value?.train_station_prices ?? [])].map(
    (price: any) => ({
      label: raceLabel(price),
      price: formatPrice(price.amount),
      // Chaque forfait mène à sa page dédiée
      to: destinationPath(price),
    })
  )
);

// Liste dupliquée pour un défilement continu
const loop = computed(() => [...destinations.value, ...destinations.value]);
</script>

<template>
  <section v-if="destinations.length" class="destinations" aria-label="Nos forfaits">
    <p class="destinations__label">Forfaits</p>
    <div class="destinations__viewport">
      <ul class="destinations__track">
        <li
          v-for="(destination, index) in loop"
          :key="`${destination.label}-${index}`"
          :aria-hidden="index >= destinations.length"
        >
          <NuxtLink :to="destination.to" class="destination">
            <span class="destination__route">{{ destination.label }}</span>
            <span class="destination__price">dès {{ destination.price }}</span>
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

@media (prefers-reduced-motion: reduce) {
  .destinations__track {
    animation: none;
    flex-wrap: wrap;
    width: auto;
  }
}
</style>
