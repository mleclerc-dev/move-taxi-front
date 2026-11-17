import AuthenticationService from "./AuthenticationService";
import ReviewService from "./ReviewService";
import QuestionService from "./QuestionService";
import UserService from "./UserService";
import PriceService from "./PriceService";
import PriceEstimationService from "./PriceEstimationService";
import OrderService from "./OrderService";

export interface ApiServiceContainer {
  authenticationService: AuthenticationService;
  reviewService: ReviewService;
  questionService: QuestionService;
  userService: UserService;
  priceService: PriceService;
  priceEstimationService: PriceEstimationService;
  orderService: OrderService;
}
