import { ApiServiceBase } from "./ApiServiceBase";

export default class QuestionService extends ApiServiceBase {
  async fetchQuestions(): Promise<any> {
    return await this.call("/api/questions", { method: "get" });
  }
}
