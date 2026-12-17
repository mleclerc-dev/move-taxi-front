/**
 * FAQ et avis publics, gardés 5 minutes côté serveur (comme les tarifs, voir sitePrices.ts) :
 * une page n’appelle plus l’API à chaque visite. Passé ce délai, la dernière version connue reste
 * servie pendant le rafraîchissement, et continue de l’être si l’API ne répond pas (au plus un jour).
 */
export const fetchSiteContent = defineCachedFunction(
  async (path: "questions" | "reviews", locale: "fr" | "en") => {
    const { public: config } = useRuntimeConfig();
    const apiBaseUrl = (config as any).api?.baseUrl ?? "";
    const response = await $fetch<{ data?: unknown }>(`${apiBaseUrl}/api/${path}`, {
      headers: { Accept: "application/json", "Accept-Language": locale },
      timeout: 8000,
    });

    if (!Array.isArray(response?.data)) {
      throw createError({ statusCode: 502, statusMessage: "Contenu indisponible" });
    }

    return response;
  },
  {
    name: "site-content",
    getKey: (path: string, locale: string) => `${path}-${locale}`,
    maxAge: 300,
    staleMaxAge: 86_400,
    swr: true,
  }
);
