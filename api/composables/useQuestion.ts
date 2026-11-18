import type { QuestionCollection } from "../models/Question";

export const useQuestion = () => {
  const { questionService } = useApi();

  const questions = useState<QuestionCollection>("question", () => ({ data: [] }));

  const fetchQuestions = async () => {
    questions.value = await questionService.fetchQuestions();
  };

  return {
    fetchQuestions,

    questions,
  };
};
