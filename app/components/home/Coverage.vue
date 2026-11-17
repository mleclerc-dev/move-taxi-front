<script setup lang="ts">
const topics = [
  {
    icon: "mdi-map-marker-path",
    title: "Aéroports et gares",
    text: "Des forfaits connus à l'avance pour rejoindre les aéroports et les gares parisiennes. Indiquez votre numéro de train ou de vol à la réservation.",
    link: { to: "/pricing", label: "Voir les forfaits" },
  },
  {
    icon: "mdi-briefcase-clock-outline",
    title: "Rendez-vous professionnels",
    text: "Un chauffeur à disposition à l'heure, à la demi-journée ou à la journée pour enchaîner vos rendez-vous, avec paiement par virement pour l'offre Business.",
    link: { to: "/business", label: "Découvrir l'offre Business" },
  },
  {
    icon: "mdi-shield-check-outline",
    title: "Sécurité du passager",
    text: "Casque homologué, veste, gants, gilet airbag et protection anti-pluie fournis. Nos chauffeurs conduisent à Paris depuis plus de 10 ans.",
    link: { to: "/equipments/security", label: "Nos équipements de sécurité" },
  },
];
</script>

<template>
  <section class="section coverage" aria-labelledby="coverage-title">
    <v-container>
      <div v-reveal class="coverage__intro">
        <p class="eyebrow">Paris intra-muros et Île-de-France</p>
        <h2 id="coverage-title" class="title">Votre taxi moto à Paris et en Île-de-France</h2>
        <p class="lead">
          Move Taxi Moto transporte ses passagers à moto dans Paris et dans toute
          l'Île-de-France. À l'arrière d'une Honda Goldwing, avec un chauffeur professionnel,
          vous gagnez du temps sur les trajets où la voiture reste bloquée dans les
          embouteillages.
        </p>
      </div>

      <ul class="coverage__grid">
        <li v-for="(topic, index) in topics" :key="topic.title" v-reveal="index * 100" class="coverage-item">
          <v-icon class="coverage-item__icon" :icon="topic.icon" size="26" aria-hidden="true" />
          <h3 class="coverage-item__title">{{ topic.title }}</h3>
          <p class="coverage-item__text">{{ topic.text }}</p>
          <NuxtLink :to="topic.link.to" class="coverage-item__link link-trace">
            {{ topic.link.label }}
            <v-icon icon="mdi-arrow-right" size="16" aria-hidden="true" />
          </NuxtLink>
        </li>
      </ul>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
.coverage__intro {
  max-width: 760px;
  margin-bottom: var(--space-6);

  .lead {
    margin-top: var(--space-3);
  }
}

.coverage__grid {
  display: grid;
  gap: var(--space-4);
  padding: 0;

  @media (min-width: 840px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--space-6);
  }
}

.coverage-item {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  padding-top: var(--space-3);
  border-top: 1px solid var(--color-border);

  // Le filet supérieur devient bordeaux au survol, tracé de gauche à droite
  &::before {
    content: "";
    position: absolute;
    top: -1px;
    left: 0;
    width: 100%;
    height: 2px;
    background: var(--color-brand);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 480ms var(--ease-out);
  }

  &:hover::before,
  &:focus-within::before {
    transform: scaleX(1);
  }
}

.coverage-item__icon {
  color: var(--color-brand);
}

.coverage-item__title {
  margin-top: var(--space-1);
  font-size: 22px;
}

.coverage-item__text {
  flex: 1;
  line-height: 1.7;
  color: var(--color-text-muted);
}

.coverage-item__link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: var(--space-1);
  font-weight: 500;
  color: var(--color-brand);

  .v-icon {
    transition: transform var(--duration) var(--ease-out);
  }

  &:hover .v-icon {
    transform: translateX(3px);
  }
}
</style>
