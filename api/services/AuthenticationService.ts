import type User from "../models/User";
import { ApiServiceBase } from "./ApiServiceBase";

export default class AuthService extends ApiServiceBase {
  async login(email: string, password: string, remember = true): Promise<any> {
    return await this.call("/api/auth/login", {
      method: "post",
      body: { email, password, remember },
    });
  }

  async logout(): Promise<any> {
    return await this.call("/api/auth/logout", { method: "post" });
  }

  async register(registerUser: any): Promise<any> {
    return await this.call("/api/auth/register", {
      method: "post",
      body: registerUser,
    });
  }

  async forgotPassword(email: string): Promise<any> {
    return await this.call("/api/auth/forgot-password", {
      method: "post",
      body: { email },
    });
  }

  async resetPassword(
    token: string,
    email: string,
    password: string,
    password_confirmation: string
  ): Promise<{ status: string }> {
    return await this.call("/api/auth/reset-password", {
      method: "post",
      body: { email, token, password, password_confirmation },
    });
  }

  async sendVerificationCode(): Promise<any> {
    return await this.call("/api/auth/verify/send", {
      method: "post",
    });
  }

  async setVerificationPhone(phone_number: string, accept_tos: boolean): Promise<any> {
    return await this.call("/api/auth/verify/phone", {
      method: "post",
      body: { phone_number, accept_tos },
    });
  }

  async verify(code: string): Promise<any> {
    return await this.call("/api/auth/verify", {
      method: "post",
      body: { code },
    });
  }

  async user(): Promise<User> {
    return await this.call("/api/user");
  }
}
