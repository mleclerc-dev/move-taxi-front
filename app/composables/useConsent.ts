/**
 * Choix de l’utilisateur sur les traceurs facultatifs (CNIL).
 * Les cookies nécessaires (connexion, sécurité) ne demandent pas de consentement.
 * Seul service tiers concerné aujourd’hui : Google Maps (carte, autocomplétion et calcul d’itinéraire).
 */
type Consent = { maps: boolean; date: string };

// Durée de conservation du choix : 6 mois (recommandation CNIL), puis la question est reposée
const CONSENT_MAX_AGE = 60 * 60 * 24 * 182;

export const useConsent = () => {
  const consent = useCookie<Consent | null>("mtm_consent", {
    maxAge: CONSENT_MAX_AGE,
    sameSite: "lax",
    path: "/",
    default: () => null,
  });

  // Ouverture du panneau depuis le lien « Gérer les cookies » du pied de page
  const panelOpen = useState<boolean>("consent-panel", () => false);

  const decided = computed(() => consent.value !== null && consent.value !== undefined);
  const mapsAllowed = computed(() => !!consent.value?.maps);

  const save = (maps: boolean): void => {
    consent.value = { maps, date: new Date().toISOString() };
    panelOpen.value = false;
  };

  return { consent, decided, mapsAllowed, panelOpen, save, open: () => (panelOpen.value = true) };
};
