/**
 * Tarifs publics (forfaits, pages, trajets fréquents), gardés 5 minutes côté serveur.
 * L’API de production limite le nombre de requêtes : une page n’appelle plus l’API à chaque visite.
 * Passé ce délai, la dernière version connue reste servie pendant le rafraîchissement ; si l’API
 * ne répond pas, elle continue d’être servie (au plus un jour).
 */
export const fetchSitePrices = defineCachedFunction(
  async () => {
    const { public: config } = useRuntimeConfig();
    const apiBaseUrl = (config as any).api?.baseUrl ?? "";
    const response = await $fetch<{ data?: any }>(`${apiBaseUrl}/api/prices`, {
      headers: { Accept: "application/json" },
      timeout: 8000,
    });

    if (!Array.isArray(response?.data?.airport_prices)) {
      throw createError({ statusCode: 502, statusMessage: "Tarifs indisponibles" });
    }

    return response.data;
  },
  {
    name: "site-prices",
    getKey: () => "all",
    maxAge: 300,
    staleMaxAge: 86_400,
    swr: true,
  }
);
