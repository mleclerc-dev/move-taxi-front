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
          La Honda Goldwing 1800 incarne l'excellence en matière de sécurité, de confort,
          de praticité et de rapidité. Cette moto emblématique offre une expérience de
          trajet exceptionnelle grâce à ses caractéristiques haut de gamme.
        </p>
      </div>
    </v-container>

    <v-container>
      <ul class="vehicles__features">
        <li v-for="(feature, index) in features" :key="feature.title" v-reveal="index * 100" class="feature">
          <v-icon class="feature__icon" :icon="feature.icon" size="28" aria-hidden="true" />
          <h3 class="feature__title">{{ feature.title }}</h3>
          <p class="feature__text">{{ feature.text }}</p>
        </li>
      </ul>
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

  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.feature {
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
</style>
