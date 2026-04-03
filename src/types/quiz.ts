export interface Quiz {
  moduleId: string;
  questions: Question[];
  passingScore: number;
}

export interface Question {
  id: string;
  type: 'multiple_choice' | 'true_false';
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface QuizResult {
  quizId: string;
  moduleId: string;
  score: number;
  answers: Map<string, string>;
  completedAt: Date;
  passed: boolean;
}

export interface UserPreferences {
  theme: 'light' | 'dark';
  fontSize: 'small' | 'medium' | 'large';
  showHints: boolean;
  autoSave: boolean;
}

export interface UserState {
  preferences: UserPreferences;
  sessionStart: Date;
  totalTimeSpent: number;
}
