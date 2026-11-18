<template>
  <!-- Version claire : photo cadrée dans le conteneur, citation sur une carte blanche qui la chevauche -->
  <section class="section statement">
    <v-container>
      <div class="statement__frame">
        <NuxtImg
          class="statement__image"
          src="/images/reviews/banner.webp"
          alt="Passager et chauffeur Move Taxi Moto sur un boulevard parisien"
          format="webp"
          sizes="xs:100vw md:100vw lg:1200px"
          loading="lazy"
        />

        <div v-reveal class="statement__card">
          <p class="eyebrow">L’expérience Move</p>
          <p class="statement__quote">
            Installé à l’arrière de nos Goldwing, laissez le trafic derrière vous.
          </p>
          <p class="statement__text">
            Nos chauffeurs, courtois et discrets, maîtrisent parfaitement la conduite et
            connaissent Paris par cœur&nbsp;: vous profitez du trajet pour vous détendre avant
            votre prochain rendez-vous.
          </p>
          <ul class="statement__specs" aria-label="À bord">
            <li>Honda Goldwing 1800</li>
            <li>Selle passager ergonomique</li>
            <li>Intercom avec le chauffeur</li>
            <li>Enceintes passager</li>
          </ul>
          <v-btn to="/equipments/vehicles" class="btn statement__cta" variant="text" append-icon="mdi-arrow-right">
            Découvrir nos motos
          </v-btn>
        </div>
      </div>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
.statement__frame {
  position: relative;
}

.statement__image {
  display: block;
  width: 100%;
  max-width: none;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  object-position: 60% 50%;
  border-radius: var(--radius-lg);
}

.statement__card {
  position: relative;
  margin: -48px var(--space-2) 0;
  padding: var(--space-4) var(--space-3);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: #fff;
  box-shadow: var(--shadow-raised);
}

.statement__quote {
  font-family: var(--font-display);
  font-size: clamp(28px, 3.2vw, 42px);
  line-height: 1.15;
  letter-spacing: -0.01em;
  color: var(--color-ink);
  text-wrap: balance;

  &::before {
    content: "“";
    display: block;
    height: 0.5em;
    font-size: 1.6em;
    line-height: 1;
    color: var(--color-accent);
  }
}

.statement__cta {
  margin-top: var(--space-4);
}

.statement__text {
  margin-top: var(--space-3);
  max-width: 52ch;
  font-size: 17px;
  line-height: 1.7;
  color: var(--color-text-muted);
}

@media (min-width: 840px) {
  .statement__frame {
    padding-bottom: var(--space-8);
  }

  .statement__image {
    aspect-ratio: 21 / 9;
  }

  // La carte chevauche le bas de la photo, côté gauche
  .statement__card {
    position: absolute;
    left: var(--space-6);
    bottom: 0;
    width: min(560px, 50%);
    margin: 0;
    padding: var(--space-6) var(--space-6) var(--space-4);
  }
}
.statement__specs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: var(--space-3) 0 0;
  padding: 0;
  list-style: none;

  li {
    padding: 6px 12px;
    border: 1px solid var(--color-border);
    border-radius: 999px;
    font-size: 13px;
    font-weight: 500;
    color: var(--color-text);
  }
}
</style>
