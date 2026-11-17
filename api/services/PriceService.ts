import { ApiServiceBase } from "./ApiServiceBase";

export default class PriceService extends ApiServiceBase {
  async fetchPrices(): Promise<any> {
    return await this.call("/api/prices", { method: "get" });
  }
}
