import React, { useState } from 'react';
import { HomePage } from '@/pages/HomePage';
import { QuizPage } from '@/pages/QuizPage';
import { DetectorPage } from '@/pages/DetectorPage';
import { PatternsPage } from '@/pages/PatternsPage';
import { PatternDetailPage } from '@/pages/PatternDetailPage';

type Page = 'home' | 'quiz' | 'detector' | 'patterns' | `pattern/${string}` | `quiz-pattern/${string}`;

export default function App() {
  const [page, setPage] = useState<Page>('home');

  const navigate = (target: string) => setPage(target as Page);

  if (page === 'home') return <HomePage onNavigate={navigate} />;
  if (page === 'quiz') return <QuizPage onNavigate={navigate} />;
  if (page === 'detector') return <DetectorPage onNavigate={navigate} />;
  if (page === 'patterns') return <PatternsPage onNavigate={navigate} />;

  if (page.startsWith('pattern/')) {
    const id = page.replace('pattern/', '');
    return <PatternDetailPage patternId={id} onNavigate={navigate} />;
  }

  if (page.startsWith('quiz-pattern/')) {
    const id = page.replace('quiz-pattern/', '');
    // Launch quiz pre-filtered to this pattern
    return <QuizPage onNavigate={navigate} preselected={[id]} />;
  }

  return <HomePage onNavigate={navigate} />;
}
