<script setup lang="ts">
const features = [
  {
    icon: "mdi-seat-recline-extra",
    title: "Selle ergonomique",
    text: "Un soutien optimal pour le passager, même sur les trajets les plus longs.",
  },
  {
    icon: "mdi-weather-windy",
    title: "Carénage et pare-brise réglable",
    text: "Le carénage complet réduit les turbulences et les bruits du vent, pour un trajet paisible.",
  },
  {
    icon: "mdi-speaker",
    title: "Enceintes passager",
    text: "Une qualité audio de premier ordre pour profiter de votre trajet.",
  },
  {
    icon: "mdi-weather-pouring",
    title: "Jupe de protection",
    text: "Une protection spéciale contre la pluie, le vent et les débris de la route, quelle que soit la météo.",
  },
];
</script>

<template>
  <section class="section vehicles">
    <v-container class="vehicles__intro">
      <div v-reveal>
        <p class="eyebrow">Notre flotte</p>
        <h2 class="title">Honda Goldwing 1800</h2>
      </div>
      <div v-reveal="120">
        <p class="lead">
          La Honda Goldwing 1800 incarne l’excellence en matière de sécurité, de confort,
          de praticité et de rapidité. Cette moto emblématique offre une expérience de
          trajet exceptionnelle grâce à ses caractéristiques haut de gamme.
        </p>
      </div>
    </v-container>

    <v-container class="vehicles__body">
      <ul class="vehicles__features">
        <li v-for="(feature, index) in features" :key="feature.title" v-reveal="index * 100" class="feature">
          <v-icon class="feature__icon" :icon="feature.icon" size="28" aria-hidden="true" />
          <h3 class="feature__title">{{ feature.title }}</h3>
          <p class="feature__text">{{ feature.text }}</p>
        </li>
      </ul>

      <!-- La moto elle-même (photo d’origine du site, affichée au plus à sa taille réelle) et ce qu’on peut emporter -->
      <figure v-reveal="150" class="vehicles__figure">
        <NuxtImg
          src="/images/equipments/vehicles/banner2.webp"
          alt="Honda Goldwing 1800 de Move Taxi Moto, vue de trois quarts"
          width="560"
          height="576"
          format="webp"
          sizes="xs:100vw md:50vw lg:560px"
          loading="lazy"
        />
        <figcaption class="vehicles__onboard">
          <p class="vehicles__onboard-title">À bord</p>
          <ul>
            <li><strong>1 passager</strong> par moto, équipé par nos soins</li>
            <li><strong>1 bagage cabine</strong> (environ 10&nbsp;kg) et un petit sac ou une mallette d’ordinateur</li>
          </ul>
        </figcaption>
      </figure>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
.vehicles__intro {
  display: grid;
  gap: var(--space-3);
  align-items: end;
  margin-bottom: var(--space-6);

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 1fr;
    gap: var(--space-8);
  }
}

.vehicles__features {
  display: grid;
  gap: var(--space-3);
  padding: 0;

  @media (min-width: 600px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  }

.feature {
  transition:
    transform var(--duration) var(--ease-out),
    box-shadow var(--duration) var(--ease-out),
    border-color var(--duration) var(--ease-out);

  &:hover {
    transform: translateY(-3px);
    box-shadow: var(--shadow-card);
  }
  padding: var(--space-4) var(--space-3);
  border-top: 2px solid var(--color-brand);
  background: #fff;
  border-radius: 0 0 var(--radius-md) var(--radius-md);
}

.feature__icon {
  color: var(--color-brand);
}

.feature__title {
  margin-top: var(--space-2);
  font-size: 22px;
  line-height: 1.3;
}

.feature__text {
  margin-top: var(--space-1);
  line-height: 1.7;
  color: var(--color-text-muted);
}
// Caractéristiques (2 × 2) à gauche, photo de la moto à droite
.vehicles__body {
  display: grid;
  gap: var(--space-4);

  @media (min-width: 1024px) {
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
    gap: var(--space-6);
    align-items: start;
  }
}

.vehicles__figure {
  position: relative;
  margin: 0;
  max-width: 560px;

  img {
    display: block;
    width: 100%;
    height: auto;
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-raised);
  }
}

// Encart « À bord » qui chevauche le bas de la photo
.vehicles__onboard {
  position: relative;
  margin: -48px var(--space-3) 0;
  padding: var(--space-3);
  border-radius: var(--radius-md);
  background: #fff;
  box-shadow: var(--shadow-card);

  ul {
    display: grid;
    gap: 8px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    position: relative;
    padding-left: 18px;
    font-size: 15px;
    line-height: 1.5;
    color: var(--color-text-muted);

    &::before {
      content: "";
      position: absolute;
      top: 0.6em;
      left: 0;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--color-accent);
    }
  }

  strong {
    font-weight: 500;
    color: var(--color-text);
  }
}

.vehicles__onboard-title {
  margin-bottom: 8px;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-accent-strong);
}
</style>
