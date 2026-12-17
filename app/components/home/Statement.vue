<template>
  <!-- Version claire : citation sur une carte blanche à gauche, photo cadrée sur la moto à droite ;
       la carte ne mord que sur le décor de la photo, jamais sur la moto ni ses passagers -->
  <section class="section statement">
    <v-container>
      <div class="statement__frame">
        <NuxtImg
          class="statement__image"
          src="/images/reviews/banner.webp"
          alt="Passager et chauffeur Move Taxi Moto sur un boulevard parisien"
          format="webp"
          sizes="xs:100vw md:100vw lg:700px"
          loading="lazy"
        />

        <div v-reveal class="statement__card">
          <p class="eyebrow">L’expérience Move</p>
          <p class="statement__quote">
            <span class="statement__quote-first">Le trafic ralentit la ville, pas votre journée.</span>
            À bord de votre Goldwing, nos chauffeurs expérimentés vous conduisent avec discrétion
            et vous permettent de rejoindre votre rendez-vous en toute sérénité.
          </p>
          <ul class="statement__specs" aria-label="Notre service">
            <li>La moto</li>
            <li>Les bagages</li>
            <li>L’équipement</li>
            <li>L’hygiène</li>
            <li>La sécurité</li>
          </ul>
          <v-btn to="/equipments/vehicles#notre-service" class="btn statement__cta" variant="text" append-icon="mdi-arrow-right">
            Découvrir notre service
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
  // La moto et ses deux passagers occupent le centre droit de la photo (35 à 81 % de sa largeur)
  object-position: 62% 50%;
  border-radius: var(--radius-lg);
}

.statement__card {
  position: relative;
  // Mobile : la carte remonte sur la chaussée, sous les roues
  margin: -24px var(--space-2) 0;
  padding: var(--space-4) var(--space-3);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: #fff;
  box-shadow: var(--shadow-raised);
}

.statement__quote {
  font-family: var(--font-display);
  font-size: clamp(23px, 2.25vw, 31px);
  line-height: 1.28;
  letter-spacing: -0.01em;
  color: var(--color-ink);
  text-wrap: pretty;

  &::before {
    content: "“";
    display: block;
    height: 0.5em;
    font-size: 1.6em;
    line-height: 1;
    color: var(--color-accent);
  }
}

.statement__quote-first {
  display: block;
  margin-bottom: 0.4em;
}

.statement__cta {
  margin-top: var(--space-4);
}

// Ordinateur : carte à gauche (5/12), photo à droite (7/12), chevauchement limité au décor
@media (min-width: 1024px) {
  .statement__frame {
    display: grid;
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    align-items: center;
  }

  .statement__image {
    grid-column: 2;
    grid-row: 1;
    // Assez large pour garder toute la moto visible à droite de la carte
    aspect-ratio: 27 / 20;
    object-position: 61% 50%;
  }

  .statement__card {
    grid-column: 1;
    grid-row: 1;
    z-index: 1;
    // Mord de 64 px sur le bord gauche de la photo (lampadaire, trottoir), pas sur la moto
    margin: 0 -64px 0 0;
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
