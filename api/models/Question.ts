export default interface Question {
  id?: number;
  question: string | null;
  answer: string | null;
}

// Réponse de /api/questions
export type QuestionCollection = {
  data: Question[];
};
