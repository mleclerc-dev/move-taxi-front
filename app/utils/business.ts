/**
 * Coordonnées de référence : celles de la fiche Google Business Profile (relevée le 18/11/2026),
 * principale source de clients. Le site doit afficher exactement les mêmes informations.
 */
export const GOOGLE_BUSINESS = {
  // Lien stable vers la fiche (identifiant CID)
  mapsUrl: "https://www.google.com/maps?cid=1327785116827488863",
  // Note de la fiche, utilisée tant que la synchronisation Google n’alimente pas l’API
  rating: 5,
  reviewCount: 33,
  latitude: 48.83301,
  longitude: 2.725079,
};

export const BUSINESS_ADDRESS = {
  streetAddress: "6 Allée Pierre Edouard Dujard",
  postalCode: "77600",
  addressLocality: "Bussy-Saint-Georges",
  addressRegion: "Île-de-France",
  addressCountry: "FR",
};
