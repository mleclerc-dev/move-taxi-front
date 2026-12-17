/**
 * Balise Google Ads (gtag.js) : indique à Google quelles annonces amènent des réservations.
 * Inactive tant que NUXT_PUBLIC_GOOGLE_ADS_ID (« AW-… ») n'est pas renseigné, et chargée
 * uniquement après l'accord du visiteur dans le bandeau cookies (CNIL).
 */
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let loaded = false;

export const useGoogleAds = () => {
  const config = useRuntimeConfig().public;
  const { adsAllowed } = useConsent();

  const id = String(config.googleAdsId || "");
  const configured = Boolean(id);
  const enabled = computed(() => configured && adsAllowed.value);

  const load = (): void => {
    if (import.meta.server || loaded || !enabled.value) return;
    loaded = true;

    window.dataLayer = window.dataLayer || [];
    // gtag attend l'objet « arguments » tel quel
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag("consent", "default", {
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "granted",
      analytics_storage: "denied",
    });
    window.gtag("js", new Date());
    window.gtag("config", id);

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.appendChild(script);
  };

  /** Retrait de l'accord : plus aucun cookie publicitaire jusqu'au rechargement de la page */
  const revoke = (): void => {
    if (!loaded || !window.gtag) return;
    window.gtag("consent", "update", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  };

  /** Page vue (navigation interne du site) */
  const trackPage = (path: string): void => {
    if (!loaded || !window.gtag || !enabled.value) return;
    window.gtag("event", "page_view", { send_to: id, page_path: path, page_location: window.location.href });
  };

  /** Conversion « réservation » : envoyée une fois la commande enregistrée */
  const trackBooking = (order: { amount?: unknown; order_number?: unknown } | null | undefined): void => {
    const label = String(config.googleAdsConversionLabel || "");
    if (!loaded || !window.gtag || !enabled.value || !label) return;
    window.gtag("event", "conversion", {
      send_to: `${id}/${label}`,
      value: Number(order?.amount) || undefined,
      currency: "EUR",
      transaction_id: order?.order_number ? String(order.order_number) : undefined,
    });
  };

  return { configured, enabled, load, revoke, trackPage, trackBooking };
};
