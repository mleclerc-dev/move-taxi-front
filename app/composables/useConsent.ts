/**
 * Choix de l’utilisateur sur les traceurs facultatifs (CNIL).
 * Les cookies nécessaires (connexion, sécurité) ne demandent pas de consentement.
 * Services tiers concernés : Google Maps (carte, autocomplétion et calcul d’itinéraire)
 * et, une fois configurée, la mesure des conversions Google Ads.
 */
type Consent = { maps: boolean; ads?: boolean; date: string };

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
  const adsAllowed = computed(() => !!consent.value?.ads);

  // Sans précision, le choix Google Ads déjà fait est conservé (accord donné depuis le formulaire de réservation)
  const save = (maps: boolean, ads: boolean = !!consent.value?.ads): void => {
    consent.value = { maps, ads, date: new Date().toISOString() };
    panelOpen.value = false;
  };

  return { consent, decided, mapsAllowed, adsAllowed, panelOpen, save, open: () => (panelOpen.value = true) };
};
