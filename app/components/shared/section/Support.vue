<template>
  <section class="section support">
    <v-container>
      <div v-reveal class="support__card">
        <div>
          <p class="eyebrow">Une question&nbsp;?</p>
          <h2 class="support__title">
            <slot name="title">Notre équipe vous répond</slot>
          </h2>
          <ul class="support__meta">
            <li>
              <v-icon icon="mdi-phone-outline" size="18" aria-hidden="true" />
              Par téléphone du lundi au samedi, de 7h00 à 20h00
            </li>
            <li>
              <v-icon icon="mdi-calendar-clock-outline" size="18" aria-hidden="true" />
              Réservation en ligne 24&nbsp;h/24, 7&nbsp;j/7
            </li>
          </ul>
        </div>
        <div class="support__actions">
          <v-btn
            href="https://wa.me/33681937825"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Écrire sur WhatsApp au 06 81 93 78 25"
            class="btn"
            variant="text"
            prepend-icon="mdi-whatsapp"
          >
            06 81 93 78 25
          </v-btn>
          <v-btn to="/booking" class="btn btn-primary" flat>Réserver en ligne</v-btn>
        </div>
      </div>
    </v-container>
  </section>
</template>

<style lang="scss">
.support__card {
  display: grid;
  gap: var(--space-4);
  align-items: center;
  padding: clamp(32px, 5vw, 64px);
  border-radius: var(--radius-lg);
  position: relative;
  isolation: isolate;
  overflow: hidden;
  color: var(--color-text);
  background: var(--color-sand);
  border: 1px solid var(--color-border);

  // Même trame de points que les heros (plan de ville), en fondu vers la gauche
  &::before {
    content: "";
    position: absolute;
    inset: 0 0 0 40%;
    z-index: -1;
    background-image: radial-gradient(circle, rgba(87, 16, 25, 0.2) 1.2px, transparent 1.6px);
    background-size: 22px 22px;
    background-repeat: repeat;
    mask-image: linear-gradient(90deg, transparent 0%, #000 70%);
    pointer-events: none;
  }

  @media (min-width: 1024px) {
    grid-template-columns: minmax(0, 1fr) auto;
  }
}

.support__title {
  font-size: clamp(28px, 3vw, 40px);
  line-height: 1.2;
}

.support__meta {
  display: grid;
  gap: 6px;
  margin: var(--space-2) 0 0;
  padding: 0;
  list-style: none;

  li {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--color-text-muted);
  }

  .v-icon {
    color: var(--color-brand);
  }
}

.support__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);

  .v-btn {
    font-variant-numeric: tabular-nums;
  }
}
</style>
