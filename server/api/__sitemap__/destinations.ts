/**
 * Source du sitemap : une URL par forfait publié (pages /taxi-moto-…), lue sur l’API des prix.
 * Si l’API ne répond pas, le sitemap reste valide avec les pages fixes.
 */
export default defineSitemapEventHandler(async () => {
  const { public: config } = useRuntimeConfig();
  const apiBaseUrl = (config as any).api?.baseUrl ?? "";

  try {
    const response = await $fetch<{ data?: unknown }>(`${apiBaseUrl}/api/prices`, { timeout: 5000 });
    return listFixedRaces(response?.data).map((race) => ({
      loc: destinationPath(race),
      changefreq: "monthly" as const,
      priority: 0.8,
    }));
  } catch {
    return [];
  }
});
