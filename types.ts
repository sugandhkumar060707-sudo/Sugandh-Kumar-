
export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface Subject {
  id: string;
  name: string;
  icon: string;
  color: string;
  chapters: string[];
}

export type AppView = 'Home' | 'Subject' | 'Quiz' | 'MindGame' | 'Results';

export interface QuizState {
  subject: string;
  chapter: string;
  setNumber: number;
  questions: Question[];
  currentQuestionIndex: number;
  userAnswers: Record<string, string>;
  timeLeft: number;
  isFinished: boolean;
}
