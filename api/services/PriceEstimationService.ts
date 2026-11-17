import { ApiServiceBase } from "./ApiServiceBase";

export default class PriceEstimationService extends ApiServiceBase {
  async priceDistanceEstimation(params: any): Promise<any> {
    return await this.call("/api/price-estimation/distance", {
      method: "post",
      body: params,
    });
  }

  async priceDurationEstimation(params: any): Promise<any> {
    return await this.call("/api/price-estimation/duration", {
      method: "post",
      body: params,
    });
  }
}
