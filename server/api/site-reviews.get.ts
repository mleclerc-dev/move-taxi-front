// Avis publics (identiques dans les deux langues), servis depuis le cache de 5 minutes
export default defineEventHandler(() => fetchSiteContent("reviews", "fr"));
