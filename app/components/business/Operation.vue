<script setup lang="ts">
// Lien « barème » vers la page dédiée ; masqué sur cette page elle-même
withDefaults(defineProps<{ scaleLink?: boolean }>(), { scaleLink: true });

// Barème réel de l’administration : durée proposée et prix de la formule conseillée pour chaque usage
const { durationRange, amountForHours } = usePriceHighlights();
const { booking } = useBooking();
const router = useRouter();

const useCases = computed(() => [
  {
    icon: "mdi-timer-sand",
    image: "/images/operation/attente-entree.webp",
    alt: "Goldwing Move Taxi Moto garée devant l’entrée d’un immeuble, prête à repartir",
    title: "Une moto pour une heure ou plus",
    text: "Vous devez quitter une réunion rapidement sans en connaître l’heure de fin\u00A0? Votre taxi moto vous attend le temps nécessaire et reste disponible dès que vous en avez besoin.",
    formula: { label: "1\u00A0heure", amount: amountForHours(1) },
  },
  {
    icon: "mdi-map-marker-path",
    image: "/images/operation/plusieurs-sites.webp",
    alt: "Taxi moto Move au pied d’un immeuble de bureaux contemporain",
    title: "Plutôt que de réserver un trajet",
    text: "Idéal pour des tournées vers différents sites d’Île-de-France ou une journée chargée\u00A0: votre taxi moto reste avec vous jusqu’à ce que vous décidiez de le libérer.",
    formula: { label: "Demi-journée · 4\u00A0h", amount: amountForHours(4) },
  },
  {
    icon: "mdi-briefcase-clock-outline",
    image: "/images/operation/deux-motos.webp",
    alt: "Deux Goldwing Move Taxi Moto stationnées côte à côte, prêtes au départ",
    title: "Gagnez du temps dans votre journée",
    text: "Une moto avec chauffeur vous accompagne pendant une heure, une demi-journée ou plus lors de vos déplacements professionnels à Paris et en région parisienne.",
    formula: { label: "Journée · 8\u00A0h", amount: amountForHours(8) },
  },
]);

// Déroulé d’une mise à disposition, du choix de la durée au tarif
const process = computed(() => [
  {
    icon: "mdi-calendar-clock-outline",
    title: "Choisissez la durée",
    text: durationRange.value
      ? `De ${durationRange.value.min}\u00A0h à ${durationRange.value.max}\u00A0h, selon votre programme.`
      : "Selon votre programme.",
  },
  {
    icon: "mdi-map-marker-outline",
    title: "Indiquez le lieu de prise en charge",
    text: "Votre chauffeur vous y attend, équipé, à l’heure convenue.",
  },
  {
    icon: "mdi-motorbike",
    title: "Il reste à vos côtés",
    text: "D’un rendez-vous à l’autre, il vous attend entre chaque étape.",
  },
  {
    icon: "mdi-tag-check-outline",
    title: "Un tarif connu à l’avance",
    text: "Forfait selon la durée, valable sur les 2 premières couronnes.",
  },
]);

const reserve = () => {
  booking.value.type = "duration";
  router.push("/booking");
};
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

      <!-- Déroulé : quatre étapes sur la ligne de trajet (point – route – point) -->
      <ol v-reveal class="operation__process" aria-label="Déroulé d’une mise à disposition">
        <li
          v-for="(stepItem, index) in process"
          :key="stepItem.title"
          class="process-step"
          :style="{ '--step': index }"
        >
          <span class="process-step__marker" aria-hidden="true">
            <v-icon :icon="stepItem.icon" size="20" />
          </span>
          <p class="process-step__index">Étape {{ index + 1 }}</p>
          <h3 class="process-step__title">{{ stepItem.title }}</h3>
          <p class="process-step__text">{{ stepItem.text }}</p>
        </li>
      </ol>

      <h3 class="operation__subtitle">Pour quels besoins&nbsp;?</h3>
      <ul class="operation__grid">
        <li v-for="(useCase, index) in useCases" :key="useCase.title" v-reveal="index * 120" class="use-case">
          <!-- Photo réelle en tête de carte, pictogramme posé à cheval sur son bord -->
          <NuxtImg
            class="use-case__photo"
            :src="useCase.image"
            :alt="useCase.alt"
            format="webp"
            width="960"
            height="600"
            sizes="xs:100vw md:50vw lg:380px"
            loading="lazy"
          />
          <span class="use-case__icon" aria-hidden="true">
            <v-icon :icon="useCase.icon" size="26" />
          </span>
          <h4 class="use-case__title">{{ useCase.title }}</h4>
          <p class="use-case__text">{{ useCase.text }}</p>
          <!-- Formule conseillée, au prix du barème -->
          <p v-if="useCase.formula.amount" class="use-case__formula">
            <span class="use-case__formula-label">Formule conseillée</span>
            <span class="use-case__formula-value">
              {{ useCase.formula.label }}
              <strong>{{ formatEuros(useCase.formula.amount) }}</strong>
              <span class="use-case__formula-tax">TTC</span>
            </span>
          </p>
        </li>
      </ul>

      <div class="operation__actions">
        <v-btn class="btn btn-primary" flat append-icon="mdi-arrow-right" @click="reserve">
          Réserver une mise à disposition
        </v-btn>
        <NuxtLink v-if="scaleLink" to="/mise-a-disposition-taxi-moto" class="operation__link">Tout savoir sur la mise à disposition</NuxtLink>
      </div>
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

// Déroulé horizontal sur ordinateur, vertical sur mobile, relié par la ligne de trajet
.operation__process {
  position: relative;
  display: grid;
  gap: var(--space-4);
  margin: 0 0 var(--space-8);
  padding: 0;
  list-style: none;

  @media (min-width: 840px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: var(--space-3);

    // Pointillé reliant les quatre repères
    &::before {
      content: "";
      position: absolute;
      top: 24px;
      left: 24px;
      // S'arrête au centre du 4e repère
      right: calc((100% - 3 * var(--space-3)) / 4 - 24px);
      border-top: 1px dashed var(--color-accent);
    }
  }
}

.process-step {
  position: relative;
  padding-left: 64px;

  @media (min-width: 840px) {
    padding-left: 0;
  }

  // Sur mobile : pointillé vertical entre les repères
  @media (max-width: 839.98px) {
    &:not(:last-child)::after {
      content: "";
      position: absolute;
      top: 52px;
      bottom: calc(-1 * var(--space-4) + 4px);
      left: 23.5px;
      border-left: 1px dashed var(--color-accent);
    }
  }
}

.process-step__marker {
  position: absolute;
  top: 0;
  left: 0;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border: 1px solid var(--color-brand);
  border-radius: 50%;
  background: var(--color-cream);
  color: var(--color-brand);

  @media (min-width: 840px) {
    position: relative;
    margin-bottom: var(--space-2);
  }
}

.process-step__index {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-accent-strong);
}

.process-step__title {
  margin-top: 4px;
  font-size: 20px;
  line-height: 1.3;
}

.process-step__text {
  margin-top: 6px;
  font-size: 15px;
  line-height: 1.6;
  color: var(--color-text-muted);
}

.operation__subtitle {
  margin-bottom: var(--space-3);
  font-size: 24px;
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
  transition:
    transform var(--duration) var(--ease-out),
    box-shadow var(--duration) var(--ease-out),
    border-color var(--duration) var(--ease-out);

  &:hover {
    transform: translateY(-3px);
    box-shadow: var(--shadow-card);
  }
  display: flex;
  flex-direction: column;
  padding: var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: #fff;
}

.use-case {
  overflow: hidden;
}

// Photo pleine largeur en haut de la carte (déborde du padding de la carte)
.use-case__photo {
  display: block;
  width: calc(100% + 2 * var(--space-4));
  max-width: none;
  height: auto;
  aspect-ratio: 16 / 10;
  margin: calc(-1 * var(--space-4)) calc(-1 * var(--space-4)) 0;
  object-fit: cover;
  transition: transform 700ms var(--ease-out);
}

@media (hover: hover) {
  .use-case:hover .use-case__photo {
    transform: scale(1.03);
  }
}

.use-case__icon {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  // À cheval sur le bas de la photo
  margin-top: -28px;
  border: 4px solid #fff;
  border-radius: 50%;
  background: var(--color-brand-soft);
  color: var(--color-brand);
}

.use-case__title {
  font-family: var(--font-display);
  font-weight: 400;
  margin-top: var(--space-3);
  font-size: 24px;
  line-height: 1.3;
}

.use-case__text {
  margin-top: var(--space-2);
  line-height: 1.7;
  color: var(--color-text-muted);
}
// Formule conseillée en pied de carte, alignée d'une carte à l'autre
.use-case__formula {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: auto;
  padding-top: var(--space-3);
  border-top: 1px solid var(--color-border);
}

.use-case__text {
  margin-bottom: var(--space-3);
}

.use-case__formula-label {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.use-case__formula-value {
  display: flex;
  align-items: baseline;
  gap: 8px;
  font-size: 15px;
  font-weight: 500;
  color: var(--color-text);
  font-variant-numeric: tabular-nums;

  strong {
    margin-left: auto;
    font-family: var(--font-display);
    font-size: 26px;
    font-weight: 400;
    color: var(--color-brand);
  }
}

.use-case__formula-tax {
  font-size: 12px;
  color: var(--color-text-muted);
}

.operation__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2) var(--space-4);
  margin-top: var(--space-6);
}

.operation__link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: 15px;
  font-weight: 500;
  color: var(--color-brand);
  text-decoration: underline;
  text-underline-offset: 3px;
}
/*
 * Animation du déroulé, déclenchée par v-reveal (classes .reveal puis .is-visible) :
 * le pointillé se trace, les repères apparaissent un à un au passage de la ligne,
 * puis un point parcourt le trajet en continu. Rien ne bouge si l'utilisateur réduit les animations
 * (v-reveal n'ajoute alors pas .reveal, et les règles ci-dessous sont neutralisées).
 */
.operation__process.reveal {
  // La liste elle-même ne glisse pas : seules ses étapes s'animent
  opacity: 1;
  transform: none;

  &::before {
    transform: scaleX(0);
    transform-origin: left center;
    transition: transform 1400ms var(--ease-out) 150ms;
  }

  .process-step__marker {
    opacity: 0;
    transform: scale(0.6);
    transition:
      opacity 500ms var(--ease-out),
      transform 600ms cubic-bezier(0.34, 1.56, 0.64, 1),
      background-color var(--duration) var(--ease-out),
      color var(--duration) var(--ease-out);
    transition-delay: calc(200ms + var(--step) * 380ms);
  }

  .process-step__index,
  .process-step__title,
  .process-step__text {
    opacity: 0;
    transform: translateY(10px);
    transition:
      opacity 600ms var(--ease-out),
      transform 600ms var(--ease-out);
    transition-delay: calc(320ms + var(--step) * 380ms);
  }

  // Mobile : le pointillé vertical se trace de haut en bas, étape par étape
  .process-step::after {
    transform: scaleY(0);
    transform-origin: top center;
    transition: transform 500ms var(--ease-out);
    transition-delay: calc(450ms + var(--step) * 380ms);
  }

  &.is-visible {
    &::before {
      transform: scaleX(1);
    }

    .process-step__marker,
    .process-step__index,
    .process-step__title,
    .process-step__text {
      opacity: 1;
      transform: none;
    }

    .process-step::after {
      transform: scaleY(1);
    }

    // Point voyageur : parcourt la ligne une fois celle-ci tracée
    @media (min-width: 840px) {
      &::after {
        opacity: 1;
        animation: process-traveller 7s var(--ease-out) 1.8s infinite;
      }
    }
  }
}

// Point voyageur (ordinateur) : bande de la largeur du pointillé, dans laquelle un point glisse
// d'un bout à l'autre (position de fond en %, indépendante de la largeur du conteneur)
@media (min-width: 840px) {
  .operation__process::after {
    content: "";
    position: absolute;
    top: 19px;
    left: 20px;
    right: calc((100% - 3 * var(--space-3)) / 4 - 28px);
    height: 11px;
    background: radial-gradient(circle, var(--color-brand) 3.5px, var(--color-brand-soft) 4px, var(--color-brand-soft) 5.5px, transparent 6px)
      0 50% / 11px 11px no-repeat;
    opacity: 0;
    pointer-events: none;
  }
}

@keyframes process-traveller {
  0% {
    opacity: 0;
    background-position: 0% 50%;
  }
  8% {
    opacity: 1;
  }
  80% {
    opacity: 1;
    background-position: 100% 50%;
  }
  100% {
    opacity: 0;
    background-position: 100% 50%;
  }
}

// Survol d'une étape : le repère se remplit
.process-step:hover .process-step__marker {
  background: var(--color-brand);
  color: #fff;
}

@media (prefers-reduced-motion: reduce) {
  .operation__process::after {
    display: none;
  }
}
</style>
