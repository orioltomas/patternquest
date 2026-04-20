import React, { useState } from 'react';
import { patterns } from '@/data/patterns';
import { questions } from '@/data/questions';
import { useQuiz } from '@/hooks/useQuiz';
import { QuizQuestion } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface QuizPageProps {
  onNavigate: (page: string) => void;
  preselected?: string[];
}

const CATEGORY_LABELS: Record<string, string> = {
  creational: 'Creacional',
  structural: 'Estructural',
  behavioral: 'Comportament',
};

const CATEGORY_BADGE: Record<string, 'creational' | 'structural' | 'behavioral'> = {
  creational: 'creational',
  structural: 'structural',
  behavioral: 'behavioral',
};

// ── Setup screen ───────────────────────────────────────────────────────────
function QuizSetup({
  selectedPatterns,
  onTogglePattern,
  onStart,
  onBack,
}: {
  selectedPatterns: string[];
  onTogglePattern: (id: string) => void;
  onStart: () => void;
  onBack: () => void;
}) {
  const grouped = {
    creational: patterns.filter((p) => p.category === 'creational'),
    structural: patterns.filter((p) => p.category === 'structural'),
    behavioral: patterns.filter((p) => p.category === 'behavioral'),
  };

  const totalSelected = selectedPatterns.length;
  const availableCount = questions.filter(
    (q) =>
      q.patternId === null ||
      totalSelected === 0 ||
      selectedPatterns.includes(q.patternId ?? '')
  ).length;

  return (
    <div className="container py-12 max-w-2xl anim-fade-up">
      <Button variant="ghost" size="sm" onClick={onBack} className="mb-6">
        ← Tornar
      </Button>

      <div className="mb-8">
        <h2
          className="font-display font-black text-3xl mb-2"
          style={{ color: 'var(--text-primary)' }}
        >
          🧠 Mode Quiz
        </h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          Selecciona els patrons que vols practicar, o deixa-ho buit per jugar amb tots.
        </p>
      </div>

      <div className="space-y-6 mb-8">
        {(Object.entries(grouped) as [keyof typeof grouped, typeof patterns][]).map(
          ([cat, list]) => (
            <div key={cat}>
              <div className="flex items-center gap-2 mb-3">
                <Badge variant={CATEGORY_BADGE[cat]}>{CATEGORY_LABELS[cat]}</Badge>
              </div>
              <div className="flex flex-wrap gap-2">
                {list.map((p) => {
                  const active = selectedPatterns.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      onClick={() => onTogglePattern(p.id)}
                      className={cn(
                        'px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-150 cursor-pointer border',
                        active
                          ? 'bg-[var(--purple)] text-white border-[var(--purple)]'
                          : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--border-active)] hover:text-[var(--text-primary)]'
                      )}
                    >
                      {p.name}
                    </button>
                  );
                })}
              </div>
            </div>
          )
        )}
      </div>

      <div className="flex items-center gap-4">
        <Button size="lg" onClick={onStart}>
          {totalSelected === 0
            ? 'Jugar amb tots els patrons'
            : `Jugar amb ${totalSelected} patró${totalSelected > 1 ? 'ns' : ''}`}
        </Button>
        <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
          {availableCount} preguntes disponibles
        </span>
      </div>
    </div>
  );
}

// ── Question card ──────────────────────────────────────────────────────────
function QuestionCard({
  question,
  answered,
  onAnswer,
}: {
  question: QuizQuestion;
  answered: string | null;
  onAnswer: (optionId: string) => void;
}) {
  const pattern = patterns.find((p) => p.id === question.patternId);

  return (
    <Card className="anim-fade-up">
      <CardHeader>
        {pattern && (
          <Badge variant={CATEGORY_BADGE[pattern.category]} className="w-fit mb-1">
            {pattern.name}
          </Badge>
        )}
        <CardTitle className="text-lg leading-snug">{question.question}</CardTitle>
        <CardDescription>
          {question.type === 'true-false' ? 'Veritat o Fals' : 'Escull la resposta correcta'}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-2.5">
        {question.options.map((opt) => {
          const isCorrect = opt.id === question.correctOptionId;
          const isSelected = answered === opt.id;

          let stateClass = '';
          if (answered) {
            if (isCorrect)
              stateClass =
                'border-emerald-500/60 bg-emerald-500/10 text-emerald-400 font-semibold';
            else if (isSelected)
              stateClass = 'border-pink-500/50 bg-pink-500/10 text-pink-400 font-semibold';
          }

          return (
            <button
              key={opt.id}
              onClick={() => onAnswer(opt.id)}
              disabled={!!answered}
              className={cn(
                'w-full text-left px-4 py-3 rounded-[var(--radius-sm)] border transition-all duration-200 text-sm leading-snug',
                answered
                  ? stateClass ||
                      'border-[var(--border)] text-[var(--text-secondary)] opacity-50'
                  : 'border-[var(--border)] bg-[var(--bg)] text-[var(--text-primary)] hover:border-[var(--border-active)] hover:bg-[var(--bg-card-hover)] cursor-pointer',
                !answered && 'cursor-pointer'
              )}
            >
              {opt.text}
            </button>
          );
        })}

        {answered && (
          <div
            className="mt-4 p-3.5 rounded-[var(--radius-sm)] text-sm leading-relaxed anim-fade-up"
            style={{
              background: 'rgba(139,92,246,0.08)',
              border: '1px solid rgba(139,92,246,0.2)',
              color: 'var(--text-secondary)',
            }}
          >
            💡 {question.explanation}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ── Results screen ─────────────────────────────────────────────────────────
function QuizResults({
  score,
  correct,
  total,
  byPattern,
  onRetry,
  onHome,
}: {
  score: number;
  correct: number;
  total: number;
  byPattern: Record<string, { total: number; correct: number }>;
  onRetry: () => void;
  onHome: () => void;
}) {
  const emoji = score >= 80 ? '🏆' : score >= 50 ? '⚡' : '💪';
  const message =
    score >= 80
      ? 'Excel·lent! Domines els patrons.'
      : score >= 50
      ? 'Bon resultat! Segueix practicant.'
      : 'Continua aprenent, ho aconseguiràs!';

  const patternBreakdown = Object.entries(byPattern).filter(
    ([key]) => key !== '__generic__'
  );

  return (
    <div className="container py-12 max-w-lg text-center anim-fade-up">
      <div className="text-6xl mb-4">{emoji}</div>
      <h2
        className="font-display font-black mb-1"
        style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', color: 'var(--text-primary)' }}
      >
        {score}%
      </h2>
      <p className="mb-1" style={{ color: 'var(--text-secondary)' }}>
        {correct} de {total} respostes correctes
      </p>
      <p className="text-sm mb-8" style={{ color: 'var(--text-muted)' }}>
        {message}
      </p>

      {patternBreakdown.length > 0 && (
        <Card className="mb-8 text-left">
          <CardHeader>
            <CardTitle className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Resultats per patró
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {patternBreakdown.map(([patternId, stats]) => {
              const pattern = patterns.find((p) => p.id === patternId);
              const pct = Math.round((stats.correct / stats.total) * 100);
              return (
                <div key={patternId}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm" style={{ color: 'var(--text-primary)' }}>
                      {pattern?.name ?? patternId}
                    </span>
                    <span
                      className="text-xs font-semibold"
                      style={{ color: pct >= 50 ? 'var(--green)' : 'var(--pink)' }}
                    >
                      {stats.correct}/{stats.total}
                    </span>
                  </div>
                  <Progress value={pct} className="h-1" />
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}

      <div className="flex gap-3 justify-center flex-wrap">
        <Button onClick={onRetry}>Tornar a jugar</Button>
        <Button variant="outline" onClick={onHome}>
          Inici
        </Button>
      </div>
    </div>
  );
}

// ── Main QuizPage ──────────────────────────────────────────────────────────
export const QuizPage: React.FC<QuizPageProps> = ({ onNavigate, preselected = [] }) => {
  const [selectedPatterns, setSelectedPatterns] = useState<string[]>(preselected);
  const [showSetup, setShowSetup] = useState(true);
  const [answered, setAnswered] = useState<string | null>(null);

  const { session, startQuiz, answerQuestion, nextQuestion, getResult, resetQuiz } = useQuiz(
    questions,
    selectedPatterns
  );

  const handleTogglePattern = (id: string) =>
    setSelectedPatterns((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );

  const handleStart = () => {
    startQuiz(10);
    setShowSetup(false);
    setAnswered(null);
  };

  const handleAnswer = (optionId: string) => {
    if (answered || !session) return;
    const currentQ = session.questions[session.currentIndex];
    setAnswered(optionId);
    answerQuestion(currentQ.id, optionId);
  };

  const handleNext = () => {
    setAnswered(null);
    nextQuestion();
  };

  const handleRetry = () => {
    resetQuiz();
    setSelectedPatterns([]);
    setShowSetup(true);
    setAnswered(null);
  };

  // ── Setup ──
  if (showSetup) {
    return (
      <QuizSetup
        selectedPatterns={selectedPatterns}
        onTogglePattern={handleTogglePattern}
        onStart={handleStart}
        onBack={() => onNavigate('home')}
      />
    );
  }

  if (!session) return null;

  const isFinished = session.finishedAt !== undefined;

  // ── Results ──
  if (isFinished) {
    const result = getResult()!;
    return (
      <QuizResults
        score={result.score}
        correct={result.correct}
        total={result.total}
        byPattern={result.byPattern}
        onRetry={handleRetry}
        onHome={() => onNavigate('home')}
      />
    );
  }

  // ── Active question ──
  const currentQ = session.questions[session.currentIndex];
  const progress = (session.currentIndex / session.questions.length) * 100;
  const isLastQuestion = session.currentIndex + 1 >= session.questions.length;

  return (
    <div className="container py-8 max-w-xl">
      {/* Top bar */}
      <div className="flex items-center gap-4 mb-6">
        <Progress value={progress} className="flex-1" />
        <span
          className="text-xs font-medium whitespace-nowrap"
          style={{ color: 'var(--text-muted)' }}
        >
          {session.currentIndex + 1} / {session.questions.length}
        </span>
      </div>

      <QuestionCard
        key={currentQ.id}
        question={currentQ}
        answered={answered}
        onAnswer={handleAnswer}
      />

      {answered && (
        <div className="mt-4 flex justify-between items-center anim-fade-up">
          <span
            className="text-sm"
            style={{
              color:
                answered === currentQ.correctOptionId ? 'var(--green)' : 'var(--pink)',
            }}
          >
            {answered === currentQ.correctOptionId ? '✓ Correcte!' : '✗ Incorrecte'}
          </span>
          <Button onClick={handleNext}>
            {isLastQuestion ? 'Veure resultats →' : 'Següent pregunta →'}
          </Button>
        </div>
      )}
    </div>
  );
};
