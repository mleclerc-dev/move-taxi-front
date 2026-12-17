/**
 * Trajets fréquents communiqués par le client, prix TTC au tarif de base.
 * Affichés dans le bandeau de l’accueil et dans « Exemples de trajets » (page tarifs).
 * Ils ne pilotent pas le calcul de la réservation : pour qu’un prix soit appliqué, le trajet
 * doit aussi exister comme forfait dans l’administration.
 */
export type PopularTrip = {
  from: string | null;
  to: string;
  amount: number;
  // Page du forfait quand elle existe
  path?: string;
  // Libellés anglais saisis dans l’administration (sinon, traduction du catalogue)
  from_en?: string | null;
  to_en?: string | null;
};

// Liste de secours, utilisée seulement si l’API ne fournit pas encore les trajets de l’administration
export const POPULAR_TRIPS: PopularTrip[] = [
  { from: "Paris", to: "CDG", amount: 95, path: "/taxi-moto-roissy-cdg" },
  { from: "Paris", to: "Orly", amount: 70, path: "/taxi-moto-orly" },
  { from: null, to: "Paris intra-muros", amount: 50 },
  { from: "CDG", to: "La Défense", amount: 120 },
  { from: "Boulogne", to: "Orly", amount: 80 },
  { from: "Orly", to: "CDG", amount: 130 },
  { from: "Neuilly", to: "CDG", amount: 100 },
];

/** Page du trajet, sauf si l’administration ne la publie plus (le lien ne mène jamais à une erreur 404). */
export const publishedTripPath = (trip: PopularTrip, prices: any): string | undefined => {
  if (!trip.path || !Array.isArray(prices?.destination_pages)) {
    return trip.path;
  }
  return listDestinationPages(prices).some((race) => destinationPath(race) === trip.path) ? trip.path : undefined;
};

/**
 * Trajets fréquents saisis dans l’administration (prix du forfait relié, toujours à jour),
 * ou la liste de secours si l’API ne les fournit pas.
 */
export const listPopularTrips = (prices: any): PopularTrip[] => {
  if (!Array.isArray(prices?.popular_trips)) {
    return POPULAR_TRIPS.map((trip) => ({ ...trip, path: publishedTripPath(trip, prices) }));
  }
  return prices.popular_trips.map((trip: any) => ({
    from: trip.from ?? null,
    to: trip.to,
    from_en: trip.from_en ?? null,
    to_en: trip.to_en ?? null,
    amount: Number(trip.amount),
    path: trip.page_slug ? `/${trip.page_slug}` : undefined,
  }));
};

/** Libellé d’un lieu dans la langue de la page */
export const tripPlace = (french: string, english: string | null | undefined, isEnglish: boolean): string =>
  isEnglish && english ? english : french;
