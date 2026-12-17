import type { ReviewCollection } from "../models/Review";

export const useReview = () => {
  // Lus via le serveur du site (cache de 5 minutes) : appel interne pendant le rendu serveur
  const requestFetch = useRequestFetch();

  const reviews = useState<ReviewCollection>("review", () => ({ data: [], average_rating: null }));

  const fetchReviews = async () => {
    reviews.value = await requestFetch<ReviewCollection>("/api/site-reviews");
  };

  // Note affichée sur le site : toujours celle de la fiche Google (l'ensemble des avis),
  // synchronisée si possible, sinon la dernière valeur connue (GOOGLE_BUSINESS)
  const ratingSummary = computed(() => {
    const google = reviews.value?.google ?? { rating: GOOGLE_BUSINESS.rating, count: GOOGLE_BUSINESS.reviewCount, url: GOOGLE_BUSINESS.mapsUrl };
    const formatted = (value: number) => value.toLocaleString(useNuxtApp().$isEnglish ? "en-GB" : "fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

    if (google && google.count > 0) {
      return { value: google.rating, average: formatted(google.rating), count: google.count, source: "google" as const, url: google.url };
    }

    const count = reviews.value?.data?.length ?? 0;
    const value = Number(reviews.value?.average_rating ?? 0);

    return count > 0 ? { value, average: formatted(value), count, source: "site" as const, url: null } : null;
  });

  return {
    fetchReviews,

    reviews,
    ratingSummary,
  };
};
