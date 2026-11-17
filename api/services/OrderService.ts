import { ApiServiceBase } from "./ApiServiceBase";

export default class OrderService extends ApiServiceBase {
  async fetchOrders(): Promise<any> {
    return await this.call("/api/orders", { method: "get" });
  }

  async storeOrder(order: any): Promise<any> {
    return await this.call("/api/orders", { method: "put", body: order });
  }
}
