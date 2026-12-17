/** Charge la balise Google Ads dès que le visiteur l'accepte, et suit les changements de page */
export default defineNuxtPlugin(() => {
  const { configured, enabled, load, revoke, trackPage } = useGoogleAds();
  if (!configured) return;

  watch(enabled, (allowed) => (allowed ? load() : revoke()), { immediate: true });

  useRouter().afterEach((to, from) => {
    if (to.fullPath !== from.fullPath) trackPage(to.fullPath);
  });
});
