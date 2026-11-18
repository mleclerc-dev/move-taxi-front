<script setup lang="ts">
const steps = [
  {
    title: "Réservez en toute simplicité",
    text: "Commandez votre course en seulement 3 clics via notre site web\u00A0: le prix s'affiche immédiatement.",
  },
  {
    title: "Laissez-vous conduire",
    text: "Nos chauffeurs professionnels vous équipent et prennent en charge le trajet jusqu'à destination.",
  },
  {
    title: "Arrivez en toute sérénité",
    text: "Nous anticipons précisément la durée de vos trajets pour garantir une arrivée à l'heure désirée.",
  },
];
</script>

<template>
  <section class="section section--sand how-it-works">
    <v-container>
      <div class="how-it-works__grid">
        <div>
          <p class="eyebrow">Comment ça marche&nbsp;?</p>
          <h2 class="title">Trois étapes, zéro stress</h2>
          <ol class="steps">
            <li v-for="(step, index) in steps" :key="step.title" v-reveal="index * 120" class="step">
              <span class="step__number" aria-hidden="true">{{ index + 1 }}</span>
              <div>
                <h3 class="step__title">{{ step.title }}</h3>
                <p class="step__text">{{ step.text }}</p>
              </div>
            </li>
          </ol>
          <v-btn to="/booking" class="btn btn-primary mt-8" flat>Réserver une course</v-btn>
        </div>

        <div v-reveal="200" class="how-it-works__media" aria-hidden="true">
          <NuxtImg
            format="webp"
            class="how-it-works__image how-it-works__image--main"
            src="/images/home/working-1.webp"
            alt=""
            width="237"
            height="397"
            loading="lazy"
          />
          <NuxtImg
            format="webp"
            class="how-it-works__image how-it-works__image--secondary"
            src="/images/home/working-2.webp"
            alt=""
            width="237"
            height="375"
            loading="lazy"
          />
        </div>
      </div>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
.how-it-works__grid {
  display: grid;
  gap: var(--space-8);
  align-items: center;

  @media (min-width: 1024px) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }
}

.steps {
  display: grid;
  gap: var(--space-4);
  margin-top: var(--space-6);
  padding: 0;
  list-style: none;
}

.step {
  position: relative;
  display: grid;
  grid-template-columns: 48px 1fr;
  gap: var(--space-3);
  align-items: start;

  // Les étapes sont reliées comme les points d'un trajet
  &:not(:last-child)::after {
    content: "";
    position: absolute;
    top: 52px;
    bottom: calc(-1 * var(--space-4) + 4px);
    left: 23.5px;
    border-left: 1px dashed var(--color-accent);
  }
}

.step__number {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border: 1px solid var(--color-brand);
  border-radius: 50%;
  background: var(--color-sand);
  font-family: var(--font-display);
  font-size: 20px;
  color: var(--color-brand);
}

.step__title {
  font-size: 24px;
  line-height: 1.3;
}

.step__text {
  margin-top: 6px;
  max-width: 46ch;
  color: var(--color-text-muted);
  line-height: 1.7;
}

// 410 px : la photo principale (58 % de large) s'affiche à 238 px, la taille de son fichier (237 px)
.how-it-works__media {
  position: relative;
  width: 100%;
  max-width: 410px;
  min-height: 460px;
  margin-inline: auto;

  @media (max-width: 599px) {
    display: none;
  }
}

.how-it-works__image {
  position: absolute;
  object-fit: cover;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-raised);
}

.how-it-works__image--main {
  top: 0;
  left: 0;
  width: 58%;
  height: 86%;
}

.how-it-works__image--secondary {
  right: 0;
  bottom: 0;
  width: 50%;
  height: 66%;
  border: 6px solid var(--color-sand);
}
</style>
