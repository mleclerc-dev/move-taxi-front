<script setup lang="ts">
// Chaque étape porte un engagement concret (repris des conditions et de la FAQ du site)
const steps = [
  {
    title: "Réservez en toute simplicité",
    text: "Commandez votre course en seulement 3 clics via notre site web\u00A0: le prix s’affiche immédiatement.",
    detail: { icon: "mdi-tag-check-outline", label: "Prix affiché avant de confirmer" },
  },
  {
    title: "Laissez-vous conduire",
    text: "Nos chauffeurs professionnels vous équipent et prennent en charge le trajet jusqu’à destination.",
    detail: { icon: "mdi-shield-check-outline", label: "Casque et équipements fournis" },
  },
  {
    title: "Arrivez en toute sérénité",
    text: "Nous anticipons précisément la durée de vos trajets pour garantir une arrivée à l’heure désirée.",
    detail: { icon: "mdi-calendar-remove-outline", label: "Annulation gratuite jusqu’à 1\u00A0h avant" },
  },
];

// Billet de course posé sur les photos : un forfait réel, tel qu’il apparaît une fois la réservation confirmée
const { firstAirportRace } = usePriceHighlights();
const ticket = computed(() => {
  const race = firstAirportRace.value;
  return race
    ? { from: race.from_location, to: race.to_location.replace(/^Aéroport\s+/i, ""), amount: formatEuros(Number(race.amount)) }
    : null;
});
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
                <p class="step__detail">
                  <v-icon :icon="step.detail.icon" size="16" aria-hidden="true" />
                  {{ step.detail.label }}
                </p>
              </div>
            </li>
          </ol>
          <v-btn to="/booking" class="btn btn-primary mt-8" flat>Réserver une course</v-btn>
        </div>

        <!-- Pas d’aria-hidden sur le bloc : il contient le bouton pause de la vidéo -->
        <div v-reveal="200" class="how-it-works__media">
          <!-- « Laissez-vous conduire » : le trajet tel que le voit le passager -->
          <div class="how-it-works__image how-it-works__image--main how-it-works__video">
            <SharedAmbientVideo
              src="/videos/trajet-passager.mp4"
              poster="/images/home/trajet-passager.webp"
              label="la vidéo filmée depuis la place passager"
            />
          </div>
          <!-- « Arrivez en toute sérénité » : dépose devant l’aérogare d’Orly -->
          <NuxtImg
            format="webp"
            class="how-it-works__image how-it-works__image--secondary"
            src="/images/home/taxi-moto-orly-depose.webp"
            alt=""
            width="480"
            height="720"
            sizes="205px"
            loading="lazy"
          />
          <!-- Billet de course : illustre l’aboutissement des trois étapes -->
          <div v-if="ticket" class="ride-ticket" aria-hidden="true">
            <p class="ride-ticket__status">
              <v-icon icon="mdi-check-circle-outline" size="16" />
              Course confirmée
            </p>
            <p class="ride-ticket__route">
              <span>{{ ticket.from }}</span>
              <span class="ride-ticket__line" />
              <span>{{ ticket.to }}</span>
            </p>
            <p class="ride-ticket__meta">
              <span>Forfait</span>
              <strong>{{ ticket.amount }}</strong>
              <span>TTC</span>
            </p>
            <p class="ride-ticket__mail">
              <v-icon icon="mdi-email-check-outline" size="14" />
              Confirmation envoyée par e-mail
            </p>
          </div>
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

// Vidéo (480 × 600) affichée à 238 × 396 px : nette jusqu'à un écran ×2
.how-it-works__video {
  overflow: hidden;
  // Le billet est posé en haut à droite : le bouton pause va en bas à gauche
  --ambient-toggle-right: auto;

  :deep(.ambient-video__toggle) {
    left: 12px;
  }
}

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
// Engagement concret de l'étape
.step__detail {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
  padding: 6px 12px;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  background: #fff;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text);

  .v-icon {
    color: var(--color-accent-strong);
  }
}

// Billet de course posé en haut à droite, sur le ciel de la photo principale (les passagers restent visibles)
.ride-ticket {
  position: absolute;
  top: 28px;
  right: -56px;
  z-index: 2;
  width: 250px;
  padding: 16px 18px;
  border-radius: var(--radius-md);
  background: #fff;
  box-shadow: var(--shadow-raised);

  // Encoches de billet de part et d'autre du pointillé
  &::before {
    content: "";
    position: absolute;
    left: 18px;
    right: 18px;
    bottom: 44px;
    border-top: 1px dashed var(--color-border);
  }

  p {
    margin: 0;
  }

  @media (max-width: 1023.98px) {
    right: 0;
  }
}

.ride-ticket__status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-accent-strong);
}

.ride-ticket__route {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 8px !important;
  font-family: var(--font-display);
  font-size: 18px;
  line-height: 1.2;
  color: var(--color-text);
}

.ride-ticket__line {
  position: relative;
  flex: 1;
  min-width: 24px;
  border-top: 1px dotted var(--color-accent);

  &::before,
  &::after {
    content: "";
    position: absolute;
    top: -3.5px;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--color-accent);
  }

  &::before {
    left: -3px;
  }

  &::after {
    right: -3px;
    background: var(--color-brand);
  }
}

.ride-ticket__meta {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin-top: 6px !important;
  font-size: 12px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-text-muted);

  strong {
    font-family: var(--font-display);
    font-size: 22px;
    font-weight: 400;
    letter-spacing: 0;
    color: var(--color-brand);
  }
}

.ride-ticket__mail {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 18px !important;
  font-size: 12px;
  color: var(--color-text-muted);
}
// Le pointillé qui relie deux étapes se trace à l'apparition de l'étape
.step.reveal::after {
  transform: scaleY(0);
  transform-origin: top center;
  transition: transform 700ms var(--ease-out) calc(var(--reveal-delay, 0ms) + 350ms);
}

.step.reveal.is-visible::after {
  transform: scaleY(1);
}
</style>
