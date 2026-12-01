import { humanQuiz } from './quiz-cuerpo-humano';
import { biodiversityQuiz } from './quiz-biodiversidad';
import { energyQuiz } from './quiz-energia';
import { geophysicsQuiz } from './quiz-geofisica';

export const quizBanks = {
  'cuerpo-humano': humanQuiz,
  biodiversidad: biodiversityQuiz,
  energia: energyQuiz,
  geofisica: geophysicsQuiz,
};
