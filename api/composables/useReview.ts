import type { ReviewCollection } from "../models/Review";

export const useReview = () => {
  const { reviewService } = useApi();

  const reviews = useState<ReviewCollection>("review", () => ({ data: [], average_rating: null }));

  const fetchReviews = async () => {
    reviews.value = await reviewService.fetchReviews();
  };

  return {
    fetchReviews,

    reviews,
  };
};
