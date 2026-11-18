/**
 * Pages par destination (/taxi-moto-orly, /taxi-moto-gare-du-nord-la-defense…) : une page par forfait
 * publié dans l’administration. Partagé entre l’application (pages, liens) et le serveur (sitemap).
 */
export type FixedRace = {
  from_location: string;
  to_location: string;
  amount: number | string;
  bidirectional?: boolean | null;
};

export type DestinationKind = "airport" | "train-station";

// Noms courts (« Aéroport Roissy Charles de Gaulle » → « Roissy-CDG ») pour les titres, listes et adresses
export const shortPlace = (place: string): string =>
  place
    .replace(/^Aéroport\s+(de\s+|d[’']\s*)?/i, "")
    .replace(/Roissy[\s-]+Charles[\s-]+de[\s-]+Gaulle/i, "Roissy-CDG")
    .trim();

const slugify = (value: string): string =>
  value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[’']/g, "-")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/**
 * Adresse de la page d’un forfait. Les trajets au départ de Paris prennent le nom de la destination seul
 * (« taxi-moto-orly », comme les recherches « taxi moto Orly ») ; les autres, départ et arrivée.
 */
export const destinationSlug = (race: Pick<FixedRace, "from_location" | "to_location">): string => {
  const to = shortPlace(race.to_location);
  return race.from_location.trim().toLowerCase() === "paris"
    ? `taxi-moto-${slugify(to)}`
    : `taxi-moto-${slugify(race.from_location)}-${slugify(to)}`;
};

export const destinationPath = (race: Pick<FixedRace, "from_location" | "to_location">): string =>
  `/${destinationSlug(race)}`;

// Liste des forfaits (aéroports puis gares) à partir de la réponse de /api/prices
export const listFixedRaces = (prices: any): Array<FixedRace & { kind: DestinationKind }> => [
  ...((prices?.airport_prices ?? []) as FixedRace[]).map((race) => ({ ...race, kind: "airport" as const })),
  ...((prices?.train_station_prices ?? []) as FixedRace[]).map((race) => ({ ...race, kind: "train-station" as const })),
];
