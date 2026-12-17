<script setup lang="ts">
/**
 * Proposition d'installer l'application : invite native quand le navigateur la permet,
 * sinon (iPhone, iPad) les deux gestes à faire dans Safari. Masquée si l'application est déjà installée.
 * - `link` : lien discret à icône (pied de page, même style que « Copier le numéro ») ;
 * - `block` : bouton pleine largeur (menu mobile, comme ses voisins) ;
 * - `card` : encart avec accroche (espace client).
 */
const props = withDefaults(defineProps<{ variant?: "link" | "block" | "card" }>(), { variant: "block" });

const { canPrompt, showIosSteps, available, install } = useInstallApp();
const stepsOpen = ref(false);
const stepsId = useId();

const onClick = () => {
  if (canPrompt.value) install();
  else stepsOpen.value = !stepsOpen.value;
};
</script>

<template>
  <div v-if="available" class="install-app" :class="`install-app--${props.variant}`">
    <template v-if="props.variant === 'card'">
      <span class="install-app__icon" aria-hidden="true">
        <v-icon icon="mdi-cellphone-arrow-down" size="22" />
      </span>
      <div class="install-app__body">
        <p class="install-app__title">L’application Move sur votre téléphone</p>
        <p class="install-app__text">
          Réservez en deux gestes depuis l’écran d’accueil, sans passer par le navigateur.
        </p>
      </div>
    </template>

    <button
      v-if="props.variant === 'link'"
      type="button"
      class="install-app__link"
      :aria-expanded="canPrompt ? undefined : stepsOpen"
      :aria-controls="canPrompt ? undefined : stepsId"
      @click="onClick"
    >
      <v-icon icon="mdi-cellphone-arrow-down" size="18" aria-hidden="true" />
      <span>{{ canPrompt ? "Installer l’application" : "Ajouter à l’écran d’accueil" }}</span>
    </button>
    <v-btn
      v-else
      class="btn install-app__button"
      variant="text"
      :block="props.variant === 'block'"
      prepend-icon="mdi-cellphone-arrow-down"
      :aria-expanded="canPrompt ? undefined : stepsOpen"
      :aria-controls="canPrompt ? undefined : stepsId"
      @click="onClick"
    >
      {{ canPrompt ? "Installer l’application" : "Ajouter à l’écran d’accueil" }}
    </v-btn>

    <!-- iPhone / iPad : Safari ne propose pas d'invite, on décrit les deux gestes -->
    <ol v-if="showIosSteps && !canPrompt" v-show="stepsOpen" :id="stepsId" class="install-app__steps">
      <li>
        Touchez
        <v-icon icon="mdi-export-variant" size="18" aria-hidden="true" />
        <strong>Partager</strong>
        dans la barre de Safari
      </li>
      <li>
        Choisissez
        <v-icon icon="mdi-plus-box-outline" size="18" aria-hidden="true" />
        <strong>Sur l’écran d’accueil</strong>
      </li>
    </ol>
  </div>
</template>

<style lang="scss" scoped>
.install-app__link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 0;
  border: 0;
  background: none;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text);
  cursor: pointer;
  transition: color var(--duration) var(--ease-out);

  .v-icon {
    color: var(--color-brand);
  }

  span {
    text-decoration: underline;
    text-decoration-color: var(--color-border);
    text-underline-offset: 4px;
    transition: text-decoration-color var(--duration) var(--ease-out);
  }

  &:hover {
    color: var(--color-brand);

    span {
      text-decoration-color: currentColor;
    }
  }

  &:focus-visible {
    outline: 2px solid var(--color-brand);
    outline-offset: 2px;
    border-radius: var(--radius-sm);
  }
}

.install-app--card {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: var(--space-1) var(--space-2);
  align-items: center;
  padding: var(--space-3);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: #fff;

  .install-app__button,
  .install-app__steps {
    grid-column: 1 / -1;
    justify-self: start;
  }

  @media (min-width: 840px) {
    grid-template-columns: auto 1fr auto;

    .install-app__button {
      grid-column: auto;
      justify-self: end;
    }
  }
}

.install-app__icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--color-brand-soft);
  color: var(--color-brand);
}

.install-app__title {
  font-family: var(--font-display);
  font-size: 20px;
  line-height: 1.3;
  color: var(--color-ink);
}

.install-app__text {
  margin-top: 4px;
  font-size: 15px;
  line-height: 1.6;
  color: var(--color-text-muted);
}

.install-app__steps {
  display: grid;
  gap: 8px;
  margin: 8px 0 0;
  padding-left: 20px;
  font-size: 15px;
  line-height: 1.5;
  color: var(--color-text);

  .v-icon {
    margin-inline: 2px;
    vertical-align: -3px;
    color: var(--color-brand);
  }
}
</style>
