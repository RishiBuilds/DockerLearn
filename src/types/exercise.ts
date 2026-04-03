export interface Exercise {
  id: string;
  moduleId: string;
  title: string;
  objective: string;
  steps: ExerciseStep[];
  hints: string[];
  commonErrors: CommonError[];
  validation: ValidationRule[];
}

export interface ExerciseStep {
  id: string;
  order: number;
  instruction: string;
  expectedCommand: string;
  expectedOutput: string;
  hint: string;
}

export interface CommonError {
  errorPattern: string;
  explanation: string;
  solution: string;
}

export interface ValidationRule {
  type: 'command' | 'output' | 'sequence';
  criteria: string;
  errorMessage: string;
}

export interface ExerciseProgress {
  exerciseId: string;
  completedSteps: string[];
  currentStep: string;
  completed: boolean;
}
