import type User from "../models/User";
import { ApiServiceBase } from "./ApiServiceBase";

export default class UserService extends ApiServiceBase {
  async updateUser(user: User): Promise<any> {
    return await this.call("/api/user/update", { method: "patch", body: user });
  }

  async updateUserPassword(password: any): Promise<any> {
    return await this.call("/api/user/update-password", {
      method: "patch",
      body: password,
    });
  }
}
