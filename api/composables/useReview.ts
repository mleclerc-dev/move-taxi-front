import type { ReviewCollection } from "../models/Review";

export const useReview = () => {
  const { reviewService } = useApi();

  const reviews = useState<ReviewCollection>("review", () => ({ data: [], average_rating: null }));

  const fetchReviews = async () => {
    reviews.value = await reviewService.fetchReviews();
  };

  // Note affichée sur le site : celle de la fiche Google (l'ensemble des avis) si elle est synchronisée,
  // sinon la moyenne des avis publiés dans l'administration
  const ratingSummary = computed(() => {
    const google = reviews.value?.google;
    const formatted = (value: number) => value.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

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
