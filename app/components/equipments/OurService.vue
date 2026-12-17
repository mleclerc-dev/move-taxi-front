<script setup lang="ts">
// Le service en détail : faits repris de la FAQ en ligne et des pages Véhicules et Sécurité
const items = [
  {
    icon: "mdi-motorbike",
    title: "La moto",
    text: "Une Honda Goldwing 1800 avec selle passager ergonomique, carénage complet, pare-brise réglable et enceintes.",
  },
  {
    icon: "mdi-bag-suitcase-outline",
    title: "Les bagages",
    text: "Un bagage cabine d’environ 10 kg, ainsi qu’un petit sac ou une mallette d’ordinateur. Pour votre sécurité, le chauffeur peut refuser un bagage trop volumineux ou trop lourd.",
  },
  {
    icon: "mdi-racing-helmet",
    title: "L’équipement",
    text: "Votre chauffeur vous fournit un casque ajusté à votre taille avec intercom, un blouson protecteur, des gants et un gilet airbag. Par mauvais temps, un tablier long vous protège de la pluie.",
  },
  {
    icon: "mdi-hand-wash-outline",
    title: "L’hygiène",
    text: "Un kit d’hygiène vous est remis à la prise en charge, avec votre équipement.",
  },
  {
    icon: "mdi-shield-check-outline",
    title: "La sécurité",
    text: "Des chauffeurs professionnels avec plus de 10 ans de conduite à Paris, des contrôles annuels stricts des motos et des protocoles d’urgence.",
  },
];
</script>

<template>
  <section id="notre-service" class="section section--sand our-service">
    <v-container>
      <div v-reveal class="our-service__header">
        <p class="eyebrow">Notre service</p>
        <h2 class="title">Tout est prévu pour votre trajet</h2>
        <p class="lead">De la prise en charge à l’arrivée, vous n’avez qu’à monter à bord.</p>
      </div>
      <ul class="our-service__grid">
        <li v-for="(item, index) in items" :key="item.title" v-reveal="index * 80" class="our-service__item">
          <span class="our-service__icon" aria-hidden="true">
            <v-icon :icon="item.icon" size="26" />
          </span>
          <h3 class="our-service__title">{{ item.title }}</h3>
          <p class="our-service__text">{{ item.text }}</p>
        </li>
      </ul>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
.our-service__header {
  max-width: 720px;
  margin-bottom: var(--space-6);

  .lead {
    margin-top: var(--space-2);
  }
}

.our-service__grid {
  display: grid;
  gap: var(--space-3);
  margin: 0;
  padding: 0;
  list-style: none;

  @media (min-width: 600px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
}

.our-service__item {
  padding: var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: #fff;
  transition:
    transform var(--duration) var(--ease-out),
    box-shadow var(--duration) var(--ease-out);

  &:hover {
    transform: translateY(-3px);
    box-shadow: var(--shadow-card);
  }

  @media (min-width: 600px) {
    &:last-child {
      grid-column: 1 / -1;
    }
  }

  @media (min-width: 1024px) {
    grid-column: span 2;

    &:nth-child(n + 4),
    &:last-child {
      grid-column: span 3;
    }
  }
}

.our-service__icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: var(--color-brand-soft);
  color: var(--color-brand);
}

.our-service__title {
  margin-top: var(--space-2);
  font-size: 24px;
  line-height: 1.3;
}

.our-service__text {
  margin-top: var(--space-1);
  line-height: 1.7;
  color: var(--color-text-muted);
}
</style>
