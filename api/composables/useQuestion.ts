import type { QuestionCollection } from "../models/Question";

export const useQuestion = () => {
  // Lue via le serveur du site (cache de 5 minutes) : appel interne pendant le rendu serveur
  const requestFetch = useRequestFetch();
  const { $isEnglish } = useNuxtApp();

  const questions = useState<QuestionCollection>("question", () => ({ data: [] }));

  const fetchQuestions = async () => {
    questions.value = await requestFetch<QuestionCollection>("/api/site-questions", {
      query: { locale: $isEnglish ? "en" : "fr" },
    });
  };

  return {
    fetchQuestions,

    questions,
  };
};
