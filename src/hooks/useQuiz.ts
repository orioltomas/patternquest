import { useState, useCallback } from 'react';
import { QuizSession, QuizQuestion, QuizResult } from '@/types';

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

export function useQuiz(allQuestions: QuizQuestion[], patternIds: string[]) {
  const [session, setSession] = useState<QuizSession | null>(null);

  const startQuiz = useCallback((questionCount = 10) => {
    const pool = patternIds.length === 0
      ? allQuestions
      : allQuestions.filter(q => q.patternId === null || patternIds.includes(q.patternId ?? ''));

    const selected = shuffle(pool).slice(0, questionCount);

    setSession({
      id: crypto.randomUUID(),
      selectedPatterns: patternIds,
      questions: selected,
      currentIndex: 0,
      answers: {},
      startedAt: new Date(),
    });
  }, [allQuestions, patternIds]);

  const answerQuestion = useCallback((questionId: string, optionId: string) => {
    setSession(prev => {
      if (!prev) return prev;
      return { ...prev, answers: { ...prev.answers, [questionId]: optionId } };
    });
  }, []);

  const nextQuestion = useCallback(() => {
    setSession(prev => {
      if (!prev) return prev;
      const nextIndex = prev.currentIndex + 1;
      if (nextIndex >= prev.questions.length) {
        return { ...prev, currentIndex: nextIndex, finishedAt: new Date() };
      }
      return { ...prev, currentIndex: nextIndex };
    });
  }, []);

  const getResult = useCallback((): QuizResult | null => {
    if (!session) return null;
    const byPattern: Record<string, { total: number; correct: number }> = {};
    let correct = 0;

    session.questions.forEach(q => {
      const answered = session.answers[q.id];
      const isCorrect = answered === q.correctOptionId;
      if (isCorrect) correct++;
      const key = q.patternId ?? '__generic__';
      if (!byPattern[key]) byPattern[key] = { total: 0, correct: 0 };
      byPattern[key].total++;
      if (isCorrect) byPattern[key].correct++;
    });

    return {
      total: session.questions.length,
      correct,
      score: Math.round((correct / session.questions.length) * 100),
      byPattern,
    };
  }, [session]);

  const resetQuiz = useCallback(() => setSession(null), []);

  return { session, startQuiz, answerQuestion, nextQuestion, getResult, resetQuiz };
}
