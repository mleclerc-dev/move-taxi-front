<script setup lang="ts">
/**
 * Fiche « carnet de route » affichée à droite des heros de page :
 * les lignes sont reliées par un tracé vertical (signature point – route – point du site).
 */
type Row = { label: string; detail?: string; value?: string };

withDefaults(
  defineProps<{
    eyebrow: string;
    title: string;
    rows: Row[];
    note?: string;
    link?: { to: string; label: string };
  }>(),
  { note: undefined, link: undefined }
);
</script>

<template>
  <aside class="hero-card" :aria-label="title">
    <p class="hero-card__eyebrow">{{ eyebrow }}</p>
    <p class="hero-card__title">{{ title }}</p>
    <!-- Perforation façon billet entre l'en-tête et l'itinéraire -->
    <span class="hero-card__perforation" aria-hidden="true" />

    <ol class="hero-card__rows">
      <li v-for="(row, index) in rows" :key="row.label" class="hero-card__row" :style="{ '--i': index }">
        <span class="hero-card__stop" aria-hidden="true" />
        <span class="hero-card__text">
          <span class="hero-card__label">{{ row.label }}</span>
          <span v-if="row.detail" class="hero-card__detail">{{ row.detail }}</span>
        </span>
        <span v-if="row.value" class="hero-card__value">{{ row.value }}</span>
      </li>
    </ol>

    <div v-if="note || link" class="hero-card__footer">
      <span v-if="note" class="hero-card__note">{{ note }}</span>
      <NuxtLink v-if="link" :to="link.to" class="hero-card__link link-trace">
        {{ link.label }}
        <v-icon icon="mdi-arrow-right" size="16" aria-hidden="true" />
      </NuxtLink>
    </div>
  </aside>
</template>

<style lang="scss" scoped>
.hero-card {
  position: relative;
  width: 100%;
  padding: var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: #fff;
  box-shadow: var(--shadow-raised);
  animation: card-in 0.9s var(--ease-out) 0.2s both;
}

.hero-card__eyebrow {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--color-accent-strong);
}

.hero-card__title {
  margin-top: 6px;
  font-family: var(--font-display);
  font-size: 28px;
  line-height: 1.15;
  color: var(--color-ink);
  text-wrap: balance;
}

.hero-card__perforation {
  position: relative;
  display: block;
  margin: var(--space-3) calc(var(--space-4) * -1) 0;
  border-top: 1px dashed var(--color-border);

  &::before,
  &::after {
    content: "";
    position: absolute;
    top: -12px;
    width: 24px;
    height: 24px;
    border: 1px solid var(--color-border);
    border-radius: 50%;
    background: var(--color-cream);
  }

  // Demi-cercles « poinçonnés » sur les bords de la carte
  &::before {
    left: -13px;
    clip-path: inset(0 0 0 50%);
  }

  &::after {
    right: -13px;
    clip-path: inset(0 50% 0 0);
  }
}

// Itinéraire : un arrêt par ligne, reliés par un filet pointillé qui se dessine au chargement
.hero-card__rows {
  position: relative;
  margin-top: var(--space-1);
  padding: 0;
  list-style: none;

  &::before {
    content: "";
    position: absolute;
    top: 22px;
    bottom: 22px;
    left: 5px;
    border-left: 2px dotted var(--color-accent);
    transform-origin: top;
    animation: route-down 1.2s var(--ease-out) 0.5s both;
  }

  // Un seul arrêt : pas d'itinéraire à tracer
  &:not(:has(> :nth-child(2)))::before {
    display: none;
  }
}

.hero-card__row {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: 14px 0;
  animation: row-in 0.7s var(--ease-out) both;
  animation-delay: calc(0.45s + var(--i) * 90ms);

  & + & {
    border-top: 1px solid var(--color-border);
  }
}

.hero-card__stop {
  position: relative;
  z-index: 1;
  flex: none;
  width: 12px;
  height: 12px;
  border: 2px solid var(--color-accent);
  border-radius: 50%;
  background: #fff;
}

.hero-card__row:first-child .hero-card__stop {
  border-color: var(--color-brand);
  background: var(--color-brand);
}

.hero-card__row:last-child .hero-card__stop {
  background: var(--color-accent);
}

.hero-card__text {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
}

.hero-card__label {
  font-weight: 500;
  color: var(--color-text);
}

.hero-card__detail {
  font-size: 14px;
  line-height: 1.5;
  color: var(--color-text-muted);
}

.hero-card__value {
  flex: none;
  font-family: var(--font-display);
  font-size: 22px;
  font-variant-numeric: tabular-nums;
  color: var(--color-brand);
}

.hero-card__footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-1) var(--space-2);
  margin-top: var(--space-2);
  padding-top: var(--space-2);
  border-top: 1px solid var(--color-border);
}

.hero-card__note {
  font-size: 13px;
  color: var(--color-text-muted);
}

.hero-card__link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  gap: 6px;
  font-weight: 500;
  color: var(--color-brand);

  .v-icon {
    transition: transform var(--duration) var(--ease-out);
  }

  &:hover .v-icon {
    transform: translateX(3px);
  }
}

@keyframes card-in {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
}

@keyframes row-in {
  from {
    opacity: 0;
    transform: translateX(-8px);
  }
}

@keyframes route-down {
  from {
    transform: scaleY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-card,
  .hero-card__row,
  .hero-card__rows::before {
    animation: none;
  }
}
</style>
