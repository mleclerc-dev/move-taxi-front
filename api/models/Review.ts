export type Review = {
  rating: string | number | null;
  name: string | null;
  comment: string | null;
  created_at?: string | null;
  // « google » pour un avis importé de la fiche Google, « site » sinon
  source?: "google" | "site";
};

// Note et nombre total d'avis de la fiche Google (synchronisés chaque jour par l'API)
export type GoogleRatingSummary = {
  rating: number;
  count: number;
  url: string | null;
};

// Réponse de /api/reviews : avis publiés + moyenne + résumé de la fiche Google
export type ReviewCollection = {
  data: Review[];
  average_rating: number | string | null;
  google?: GoogleRatingSummary | null;
};
