<script setup lang="ts">
const commitments = [
  {
    icon: "mdi-tag-check-outline",
    title: "Maîtrise",
    text: "Prix forfaitaires connus dès la commande. Vous pouvez annuler gratuitement votre commande jusqu’à 1 heure avant la prise en charge.",
    proof: "Annulation gratuite jusqu’à 1\u00A0h avant",
  },
  {
    icon: "mdi-clock-fast",
    title: "Rapidité",
    text: "Grâce à notre expertise de la circulation parisienne, nous anticipons précisément la durée de vos trajets\u00A0: fini les embouteillages et les retards.",
    proof: "Vol ou train suivi en temps réel",
    link: { to: "/pricing#exemples", label: "Voir des exemples de trajets" },
  },
  {
    icon: "mdi-shield-check-outline",
    title: "Sécurité",
    text: "Tous nos chauffeurs sont des professionnels expérimentés. Casque, veste, gants et protection anti-pluie sont fournis par votre chauffeur.",
    proof: "SMS à l’arrivée du chauffeur",
  },
];
</script>

<template>
  <section class="section commitments">
    <v-container>
      <div v-reveal class="commitments__intro">
        <div>
          <p class="eyebrow">Nos engagements</p>
          <h2 class="title">Bien plus qu’un simple moyen de transport</h2>
        </div>
        <div>
          <p class="lead">
            Nous mettons un point d’honneur à vous offrir une expérience de voyage
            haut de gamme, où chaque instant est pensé pour votre satisfaction.
          </p>
          <NuxtLink to="/about" class="commitments__about link-trace">Qui sommes-nous&nbsp;?</NuxtLink>
        </div>
      </div>

      <ul class="commitments__list">
        <li v-for="(commitment, index) in commitments" :key="commitment.title" v-reveal="index * 120" class="commitment">
          <span class="commitment__icon" aria-hidden="true">
            <v-icon :icon="commitment.icon" size="26" />
          </span>
          <h3 class="commitment__title">{{ commitment.title }}</h3>
          <p class="commitment__text">{{ commitment.text }}</p>
          <p class="commitment__proof">
            <v-icon icon="mdi-check" size="16" aria-hidden="true" />
            {{ commitment.proof }}
          </p>
          <NuxtLink v-if="commitment.link" :to="commitment.link.to" class="commitment__more link-trace">
            {{ commitment.link.label }}
          </NuxtLink>
        </li>
      </ul>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
.commitments__about {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  margin-top: var(--space-1);
  font-weight: 500;
  color: var(--color-brand);
}

.commitments__intro {
  display: grid;
  gap: var(--space-3);
  align-items: end;
  margin-bottom: var(--space-8);

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 1fr;
    gap: var(--space-8);
  }
}

.commitments__list {
  display: grid;
  gap: 1px;
  background: var(--color-border);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;

  @media (min-width: 840px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.commitment {
  position: relative;
  padding: var(--space-6) var(--space-4);
  background: #fff;
  transition: background-color var(--duration) var(--ease-out);

  // Filet doré qui se trace en haut de la carte au survol (signature « route »)
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: var(--space-4);
    right: var(--space-4);
    height: 2px;
    background: var(--color-accent);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 420ms var(--ease-out);
  }

  &:hover {
    background: var(--color-cream);

    &::before {
      transform: scaleX(1);
    }

    .commitment__icon {
      background: var(--color-brand);
      color: #fff;
    }
  }
}

.commitment__icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: var(--color-brand-soft);
  color: var(--color-brand);
  transition:
    background-color var(--duration) var(--ease-out),
    color var(--duration) var(--ease-out);
}

.commitment__title {
  margin-top: var(--space-3);
  font-size: 28px;
}

.commitment__text {
  margin-top: var(--space-2);
  font-size: 16px;
  line-height: 1.7;
  color: var(--color-text-muted);
}
// Preuve concrète en pied de carte
.commitment {
  display: flex;
  flex-direction: column;
}

.commitment__more {
  align-self: flex-start;
  margin-top: var(--space-1);
  font-size: 14px;
  font-weight: 500;
  color: var(--color-brand);
}

.commitment__proof {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: auto;
  padding-top: var(--space-3);
  font-size: 14px;
  font-weight: 500;
  color: var(--color-brand);

  .v-icon {
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: var(--color-brand-soft);
  }
}
</style>
