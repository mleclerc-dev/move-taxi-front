<script setup lang="ts">
/**
 * Bandeau de consentement (CNIL) : refuser est aussi simple qu’accepter, le choix est modifiable
 * à tout moment (« Gérer les cookies » en pied de page) et conservé 6 mois.
 */
const { decided, consent, panelOpen, save } = useConsent();
// Choix Google Ads proposé seulement quand la balise est configurée
const { configured: adsConfigured } = useGoogleAds();

// Affiché après hydratation : n’interfère ni avec le rendu serveur ni avec le premier affichage (LCP)
const mounted = ref(false);
onMounted(() => (mounted.value = true));

const visible = computed(() => mounted.value && (!decided.value || panelOpen.value));
const customizing = ref(false);
const mapsChoice = ref(false);
const adsChoice = ref(false);

watch(visible, (isVisible) => {
  if (isVisible) {
    mapsChoice.value = !!consent.value?.maps;
    adsChoice.value = !!consent.value?.ads;
    customizing.value = panelOpen.value;
  }
});

const close = () => {
  // Fermer le panneau rouvert depuis le pied de page conserve le choix précédent
  if (decided.value) panelOpen.value = false;
};
</script>

<template>
  <Transition name="consent">
    <section v-if="visible" class="consent" role="region" aria-labelledby="consent-title">
      <div class="consent__head">
        <p id="consent-title" class="consent__title">Vos choix de confidentialité</p>
        <v-btn
          v-if="decided"
          icon="mdi-close"
          variant="text"
          size="small"
          aria-label="Fermer sans modifier mes choix"
          @click="close()"
        />
      </div>

      <p class="consent__text">
        Nous utilisons uniquement les cookies nécessaires au site (connexion, sécurité). Avec votre accord,
        nous chargeons aussi <strong>Google Maps</strong> pour afficher la carte et calculer votre trajet :
        Google peut alors déposer ses propres cookies.
        <template v-if="adsConfigured">
          Nous mesurons aussi, avec votre accord, les réservations issues de nos annonces <strong>Google Ads</strong>.
        </template>
        <a href="/files/rgpd.pdf" target="_blank" rel="noopener">Politique de cookies</a>
      </p>

      <ul v-if="customizing" class="consent__choices">
        <li>
          <div>
            <p class="consent__choice-title">Nécessaires</p>
            <p class="consent__choice-text">Connexion à votre compte, sécurité des formulaires.</p>
          </div>
          <span class="consent__always">Toujours actifs</span>
        </li>
        <li>
          <div>
            <p id="consent-maps" class="consent__choice-title">Google Maps</p>
            <p class="consent__choice-text">Carte, suggestions d’adresses et calcul du tarif en ligne.</p>
          </div>
          <v-switch v-model="mapsChoice" color="primary" inset hide-details aria-labelledby="consent-maps" />
        </li>
        <li v-if="adsConfigured">
          <div>
            <p id="consent-ads" class="consent__choice-title">Google Ads</p>
            <p class="consent__choice-text">Mesure des réservations issues de nos annonces Google.</p>
          </div>
          <v-switch v-model="adsChoice" color="primary" inset hide-details aria-labelledby="consent-ads" />
        </li>
      </ul>

      <div class="consent__actions">
        <template v-if="customizing">
          <v-btn class="btn" variant="text" @click="save(mapsChoice, adsChoice)">Enregistrer mes choix</v-btn>
        </template>
        <template v-else>
          <v-btn class="btn" variant="text" @click="save(false, false)">Tout refuser</v-btn>
          <v-btn class="btn" variant="text" @click="save(true, adsConfigured)">Tout accepter</v-btn>
          <button type="button" class="consent__customize" @click="customizing = true">Personnaliser</button>
        </template>
      </div>
    </section>
  </Transition>
</template>

<style lang="scss" scoped>
.consent {
  position: fixed;
  z-index: 2100;
  right: 16px;
  bottom: 16px;
  left: 16px;
  max-width: 440px;
  padding: var(--space-3);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: #fff;
  box-shadow: var(--shadow-raised);
  color: var(--color-text);
  // Jamais plus haut que l'écran (mode « Personnaliser » sur petit téléphone) : le contenu défile
  max-height: calc(100dvh - 32px - var(--consent-lift, 0px));
  overflow-y: auto;
  overscroll-behavior: contain;
  margin-bottom: calc(var(--consent-lift, 0px) + env(safe-area-inset-bottom, 0px));

  @media (min-width: 600px) {
    right: auto;
    left: 24px;
    bottom: 24px;
  }
}

// Accueil mobile / tablette : le bandeau se place au-dessus de la barre de réservation collante
@media (max-width: 1023px) {
  :global(body:has(.sticky-booking) .consent) {
    --consent-lift: 76px;
  }
}

.consent__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-1);
}

.consent__title {
  font-family: var(--font-display);
  font-size: 22px;
  line-height: 1.2;
  color: var(--color-ink);
}

.consent__text {
  margin-top: var(--space-1);
  font-size: 14px;
  line-height: 1.6;
  color: var(--color-text-muted);

  a {
    color: var(--color-brand);
    text-decoration: underline;
    text-underline-offset: 2px;
  }
}

.consent__choices {
  display: grid;
  gap: var(--space-1);
  margin-top: var(--space-2);
  padding: 0;
  list-style: none;

  li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
    padding: 12px 14px;
    border-radius: var(--radius-md);
    background: var(--color-cream);
  }
}

.consent__choice-title {
  font-weight: 600;
  color: var(--color-ink);
}

.consent__choice-text {
  font-size: 13px;
  color: var(--color-text-muted);
}

.consent__always {
  flex: none;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-accent-strong);
}

.consent__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-1);
  margin-top: var(--space-2);

  // Refuser et accepter : même poids visuel (exigence CNIL)
  .v-btn.btn {
    flex: 1 1 140px;
    min-height: 44px;
    color: var(--color-ink);
  }
}

.consent__customize {
  flex-basis: 100%;
  min-height: 44px;
  border: 0;
  background: none;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-brand);
  text-decoration: underline;
  text-underline-offset: 3px;
}

// Entrée par glissement (sans fondu depuis 0 : jamais candidat LCP retardé)
.consent-enter-active,
.consent-leave-active {
  transition: transform 320ms var(--ease-out);
}

.consent-enter-from,
.consent-leave-to {
  transform: translateY(calc(100% + 32px));
}

@media (prefers-reduced-motion: reduce) {
  .consent-enter-active,
  .consent-leave-active {
    transition: none;
  }
}
</style>
