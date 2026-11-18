export type Review = {
  rating: string | number | null;
  name: string | null;
  comment: string | null;
  created_at?: string | null;
  // « google » pour un avis importé de la fiche Google, « site » sinon
  source?: "google" | "site";
};

// Réponse de /api/reviews : avis publiés + moyenne
export type ReviewCollection = {
  data: Review[];
  average_rating: number | string | null;
};
