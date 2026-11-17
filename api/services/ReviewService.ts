import { ApiServiceBase } from "./ApiServiceBase";

export default class ReviewService extends ApiServiceBase {
  async fetchReviews(): Promise<any> {
    return await this.call("/api/reviews", { method: "get" });
  }
}
