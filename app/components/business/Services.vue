<template>
  <section class="section section--sand drivers">
    <v-container class="drivers__grid">
      <div v-reveal class="drivers__media">
        <NuxtImg
          src="/images/business/services.webp"
          alt="Chauffeur Move Taxi Moto prenant en charge un client professionnel"
          format="webp"
          sizes="xs:100vw md:50vw lg:502px"
          width="502"
          height="480"
          loading="lazy"
        />
        <!-- Repère d’expérience posé sur la photo (fait repris de la page Sécurité) -->
        <p class="drivers__badge">
          <strong>10+</strong>
          <span>ans de conduite<br />à Paris</span>
        </p>
      </div>
      <div v-reveal="150" class="drivers__content">
        <p class="eyebrow">Chauffeurs</p>
        <h2 class="title">Des professionnels à votre service</h2>
        <p class="lead">
          Les chauffeurs de Move Taxi Moto sont des professionnels courtois et discrets,
          maîtrisant parfaitement la conduite et ayant une connaissance approfondie de Paris.
        </p>
        <p class="drivers__text">
          Installé confortablement à l’arrière de nos Goldwing, vous apprécierez la capacité
          de votre chauffeur à éviter les embouteillages, vous permettant ainsi de vous
          détendre avant votre prochain rendez-vous.
        </p>
        <ul class="drivers__points">
          <li><v-icon icon="mdi-check" size="18" aria-hidden="true" />Paiement par virement pour l’offre Business</li>
          <li><v-icon icon="mdi-check" size="18" aria-hidden="true" />Équipements de sécurité fournis à chaque passager</li>
          <li><v-icon icon="mdi-check" size="18" aria-hidden="true" />Une heure, une demi-journée ou une journée complète</li>
          <li><v-icon icon="mdi-check" size="18" aria-hidden="true" />SMS à l’arrivée du chauffeur&nbsp;: nom, plaque et téléphone</li>
        </ul>
        <v-btn to="/equipments/security" class="btn mt-8" variant="text" append-icon="mdi-arrow-right">
          Nos équipements de sécurité
        </v-btn>
      </div>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
.drivers__grid {
  display: grid;
  gap: var(--space-8);
  align-items: center;

  @media (min-width: 1024px) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }
}

// Format et largeur natifs de la photo (502 × 480) : ni recadrage ni agrandissement
.drivers__media img {
  width: 100%;
  max-width: 502px;
  height: auto;
  aspect-ratio: 502 / 480;
  object-fit: cover;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-raised);
}

.drivers__content .lead {
  margin-top: var(--space-3);
}

.drivers__text {
  margin-top: var(--space-2);
  max-width: 60ch;
  line-height: 1.7;
  color: var(--color-text-muted);
}

.drivers__points {
  display: grid;
  gap: 12px;
  margin-top: var(--space-4);
  padding: 0;

  li {
    display: flex;
    align-items: center;
    gap: 12px;

    .v-icon {
      color: var(--color-brand);
    }
  }
}
.drivers__media {
  position: relative;
  max-width: 502px;
}

// Pastille d'expérience à cheval sur le coin de la photo
.drivers__badge {
  position: absolute;
  right: -16px;
  bottom: 24px;
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0;
  padding: 14px 18px;
  border-radius: var(--radius-md);
  background: #fff;
  box-shadow: var(--shadow-raised);

  strong {
    font-family: var(--font-display);
    font-size: 40px;
    font-weight: 400;
    line-height: 1;
    color: var(--color-brand);
  }

  span {
    font-size: 13px;
    font-weight: 500;
    line-height: 1.35;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--color-text-muted);
  }

  @media (max-width: 599.98px) {
    right: 12px;
  }
}
</style>
