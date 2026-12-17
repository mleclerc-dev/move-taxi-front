/**
 * Source du sitemap : une URL par forfait publié (pages /taxi-moto-…), lue sur l’API des prix.
 * Si l’API ne répond pas, le sitemap reste valide avec les pages fixes.
 */
export default defineSitemapEventHandler(async () => {
  try {
    // Même cache que les pages : pas d’appel supplémentaire à l’API
    return listDestinationPages(await fetchSitePrices()).map((race) => {
      // Photo du lieu (Google Images) quand nos chauffeurs y ont été photographiés
      const photo = destinationPhoto(race);
      return {
        loc: destinationPath(race),
        // Déclinée automatiquement en français et en anglais
        _i18nTransform: true,
        changefreq: "monthly" as const,
        priority: 0.8 as const,
        ...(photo ? { images: [{ loc: photo.src }] } : {}),
      };
    });
  } catch {
    return [];
  }
});
