// Tarifs publics pour le site (rendu serveur et navigateur), servis depuis le cache de 5 minutes
export default defineEventHandler(async () => ({ data: await fetchSitePrices() }));
