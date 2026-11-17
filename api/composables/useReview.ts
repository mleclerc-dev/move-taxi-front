import { type Review } from "../models/Review";

export const useReview = () => {
  const { reviewService } = useApi();

  const reviews = useState<Array<Review>>("review", () => []);

  const fetchReviews = async () => {
    reviews.value = await reviewService.fetchReviews();
  };

  return {
    fetchReviews,

    reviews,
  };
};
