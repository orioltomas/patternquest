// ── Pattern categories ──────────────────────────────────────────────────────
export type PatternCategory = 'creational' | 'structural' | 'behavioral';

// ── Design Pattern ──────────────────────────────────────────────────────────
export interface DesignPattern {
  id: string;
  name: string;
  category: PatternCategory;
  slug: string;           // for refactoring.guru URL
  summary: string;
  intent: string;
  useCases: string[];
  keywords: string[];     // for NLP matching in detector
  pros: string[];
  cons: string[];
  refactoringGuruUrl: string;
}

// ── Quiz ────────────────────────────────────────────────────────────────────
export type QuestionType = 'multiple-choice' | 'true-false' | 'match';

export interface QuizOption {
  id: string;
  text: string;
}

export interface QuizQuestion {
  id: string;
  patternId: string | null;   // null = generic/cross-pattern
  type: QuestionType;
  question: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface QuizSession {
  id: string;
  selectedPatterns: string[];   // patternIds; empty = all
  questions: QuizQuestion[];
  currentIndex: number;
  answers: Record<string, string>; // questionId → optionId
  startedAt: Date;
  finishedAt?: Date;
}

export interface QuizResult {
  total: number;
  correct: number;
  score: number;          // 0-100
  byPattern: Record<string, { total: number; correct: number }>;
}

// ── Pattern Detector ────────────────────────────────────────────────────────
export interface DetectorResult {
  pattern: DesignPattern;
  confidence: number;     // 0-1
  reasoning: string;
}
