// FAQ publique dans la langue de la page, servie depuis le cache de 5 minutes
export default defineEventHandler((event) =>
  fetchSiteContent("questions", getQuery(event).locale === "en" ? "en" : "fr")
);
