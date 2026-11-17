<script setup lang="ts">
const useCases = [
  {
    icon: "mdi-timer-sand",
    title: "Une moto pour une heure ou plus",
    text: "Vous devez quitter une réunion rapidement sans en connaître l'heure de fin\u00A0? Votre taxi moto vous attend le temps nécessaire et reste disponible dès que vous en avez besoin.",
  },
  {
    icon: "mdi-map-marker-path",
    title: "Plutôt que de réserver un trajet",
    text: "Idéal pour des tournées vers différents sites d'Île-de-France ou une journée chargée\u00A0: votre taxi moto reste avec vous jusqu'à ce que vous décidiez de le libérer.",
  },
  {
    icon: "mdi-briefcase-clock-outline",
    title: "Gagnez du temps dans votre journée",
    text: "Une moto avec chauffeur vous accompagne pendant une heure, une demi-journée ou plus lors de vos déplacements professionnels à Paris et en région parisienne.",
  },
];
</script>

<template>
  <section class="section operation">
    <v-container>
      <div v-reveal class="operation__header">
        <div>
          <p class="eyebrow">Mise à disposition</p>
          <h2 class="title">Comment fonctionne une mise à disposition&nbsp;?</h2>
        </div>
        <p class="lead">
          Votre temps est précieux&nbsp;: un chauffeur et sa moto restent à vos côtés pour
          enchaîner rendez-vous et déplacements, sans contraintes.
        </p>
      </div>

      <ol class="operation__grid">
        <li v-for="(useCase, index) in useCases" :key="useCase.title" v-reveal="index * 120" class="use-case">
          <span class="use-case__icon" aria-hidden="true">
            <v-icon :icon="useCase.icon" size="26" />
          </span>
          <h3 class="use-case__title">{{ useCase.title }}</h3>
          <p class="use-case__text">{{ useCase.text }}</p>
        </li>
      </ol>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
.operation__header {
  display: grid;
  gap: var(--space-2);
  align-items: end;
  margin-bottom: var(--space-6);

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 1fr;
    gap: var(--space-8);
  }
}

.operation__grid {
  display: grid;
  gap: var(--space-3);
  padding: 0;
  list-style: none;

  @media (min-width: 840px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.use-case {
  padding: var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: #fff;
}

.use-case__icon {
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: var(--color-brand-soft);
  color: var(--color-brand);
}

.use-case__title {
  margin-top: var(--space-3);
  font-size: 24px;
  line-height: 1.3;
}

.use-case__text {
  margin-top: var(--space-2);
  line-height: 1.7;
  color: var(--color-text-muted);
}
</style>
