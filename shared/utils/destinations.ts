/**
 * Pages par destination (/taxi-moto-orly, /taxi-moto-gare-du-nord-la-defense…) : une page par forfait
 * publié dans l’administration. Partagé entre l’application (pages, liens) et le serveur (sitemap).
 */
export type FixedRace = {
  from_location: string;
  to_location: string;
  amount: number | string;
  bidirectional?: boolean | null;
  type?: string;
  // Page du forfait : renseignés par l’administration (une adresse publiée ne change plus)
  has_page?: boolean | null;
  page_slug?: string | null;
  page_content?: DestinationPageContent | null;
};

export type DestinationPageTip = { icon?: string; title: string; text: string };
export type DestinationPageQuestion = { question: string; answer: string };
export type DestinationPageText = {
  seo_title?: string;
  seo_description?: string;
  intro?: string;
  meeting_point?: string;
  duration_day?: string;
  duration_peak?: string;
  tips?: DestinationPageTip[];
  questions?: DestinationPageQuestion[];
};
export type DestinationPageContent = {
  photo?: "orly" | "roissy-cdg" | "video";
  fr?: DestinationPageText;
  en?: DestinationPageText;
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
export const destinationSlug = (race: Pick<FixedRace, "from_location" | "to_location" | "page_slug">): string => {
  if (race.page_slug) {
    return race.page_slug;
  }
  const to = shortPlace(race.to_location);
  return race.from_location.trim().toLowerCase() === "paris"
    ? `taxi-moto-${slugify(to)}`
    : `taxi-moto-${slugify(race.from_location)}-${slugify(to)}`;
};

export const destinationPath = (race: Pick<FixedRace, "from_location" | "to_location" | "page_slug">): string =>
  `/${destinationSlug(race)}`;

// Lien vers la page du forfait, ou rien si l’administration n’en publie pas (le prix reste affiché)
export const racePagePath = (race: FixedRace): string | undefined =>
  race.has_page === false ? undefined : destinationPath(race);

// Liste des forfaits (aéroports puis gares) à partir de la réponse de /api/prices
export const listFixedRaces = (prices: any): Array<FixedRace & { kind: DestinationKind }> => [
  ...((prices?.airport_prices ?? []) as FixedRace[]).map((race) => ({ ...race, kind: "airport" as const })),
  ...((prices?.train_station_prices ?? []) as FixedRace[]).map((race) => ({ ...race, kind: "train-station" as const })),
];

// Forfaits qui ont une page, sans limite de nombre (les listes de tarifs restent limitées à 3 par type)
export const listDestinationPages = (prices: any): Array<FixedRace & { kind: DestinationKind }> =>
  Array.isArray(prices?.destination_pages)
    ? (prices.destination_pages as FixedRace[]).map((race) => ({
        ...race,
        kind: race.type === "airport" ? ("airport" as const) : ("train-station" as const),
      }))
    : listFixedRaces(prices).filter((race) => race.has_page !== false);

// og : image de partage 1200 × 630 (aperçus WhatsApp, LinkedIn, Facebook…)
export type DestinationPhoto = { src: string; alt: string; og: string };

/**
 * Photo réelle d’une course Move sur le lieu du forfait (aéroports photographiés par nos chauffeurs).
 * Sans photo du lieu, la page affiche la vidéo du trajet filmé depuis la place passager.
 */
export const destinationPhoto = (
  race: Pick<FixedRace, "from_location" | "to_location" | "page_content">
): DestinationPhoto | null => {
  const choice = race.page_content?.photo;
  if (choice === "video") {
    return null;
  }
  const places = `${race.from_location} ${race.to_location}`.toLowerCase();
  if (choice === "orly" || (!choice && places.includes("orly"))) {
    return {
      src: "/images/destinations/orly.webp",
      alt: "Taxis motos Move à la dépose de l’aéroport d’Orly",
      og: "/images/destinations/og-orly.jpg",
    };
  }
  if (choice === "roissy-cdg" || (!choice && /roissy|charles[\s-]+de[\s-]+gaulle|\bcdg\b/.test(places))) {
    return {
      src: "/images/destinations/roissy-cdg.webp",
      alt: "Taxi moto Move garé devant le terminal 2 de l’aéroport Roissy-Charles de Gaulle",
      og: "/images/destinations/og-roissy-cdg.jpg",
    };
  }
  return null;
};
