import type Question from "../models/Question";

export const useQuestion = () => {
  const { questionService } = useApi();

  const questions = useState<Array<Question>>("question", () => []);

  const fetchQuestions = async () => {
    questions.value = await questionService.fetchQuestions();
  };

  return {
    fetchQuestions,

    questions,
  };
};
