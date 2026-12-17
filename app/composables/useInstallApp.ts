/**
 * Installation de l'application (PWA), selon ce que permet le navigateur :
 * - Chrome, Edge, Android : invite native (`beforeinstallprompt`, relayée par @vite-pwa/nuxt) ;
 * - iPhone, iPad : pas d'invite possible, on montre les deux gestes (Partager → Sur l'écran d'accueil) ;
 * - application déjà ouverte en mode installé : rien à proposer.
 * Détection côté client uniquement : à afficher dans un <ClientOnly>.
 */
export const useInstallApp = () => {
  const { $pwa } = useNuxtApp();
  const isIos = ref(false);
  const isStandalone = ref(false);

  onMounted(() => {
    const ua = navigator.userAgent;
    // iPadOS se présente comme un Mac : on le reconnaît à l'écran tactile
    isIos.value = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    isStandalone.value =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
  });

  // $pwa est un objet réactif (propriétés déjà déballées) ; unref couvre aussi le typage en Ref
  const canPrompt = computed(
    () => Boolean(unref($pwa?.showInstallPrompt)) && !unref($pwa?.isPWAInstalled) && !isStandalone.value
  );
  const showIosSteps = computed(() => isIos.value && !isStandalone.value);
  const available = computed(() => canPrompt.value || showIosSteps.value);

  const install = () => $pwa?.install();

  return { canPrompt, showIosSteps, available, install };
};
