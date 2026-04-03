import React, { useState } from 'react';
import { patterns } from '@/data/patterns';
import { questions } from '@/data/questions';
import { useQuiz } from '@/hooks/useQuiz';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

interface QuizPageProps { onNavigate: (page: string) => void; preselected?: string[]; }

export const QuizPage: React.FC<QuizPageProps> = ({ onNavigate, preselected = [] }) => {
  const [selectedPatterns, setSelectedPatterns] = useState<string[]>(preselected);
  const [showSetup, setShowSetup] = useState(true);
  const [answered, setAnswered] = useState<string | null>(null);

  const { session, startQuiz, answerQuestion, nextQuestion, getResult, resetQuiz } = useQuiz(questions, selectedPatterns);

  const togglePattern = (id: string) =>
    setSelectedPatterns(prev => prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]);

  const handleStart = () => { startQuiz(10); setShowSetup(false); setAnswered(null); };

  const handleAnswer = (optionId: string) => {
    if (answered) return;
    setAnswered(optionId);
    answerQuestion(currentQ.id, optionId);
  };

  const handleNext = () => { setAnswered(null); nextQuestion(); };

  if (showSetup) return (
    <div className="container" style={{ padding: '3rem 1.5rem', maxWidth: '720px' }}>
      <Button variant="ghost" size="sm" onClick={() => onNavigate('home')} style={{ marginBottom: '2rem' }}>← Tornar</Button>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>🧠 Mode Quiz</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
        Selecciona els patrons que vols practicar (o deixa-ho buit per a tots).
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '2.5rem' }}>
        {patterns.map(p => (
          <button key={p.id} onClick={() => togglePattern(p.id)} style={{
            padding: '8px 16px', borderRadius: '99px', cursor: 'pointer', fontFamily: 'var(--font-body)',
            fontSize: '0.85rem', fontWeight: 500, transition: 'all .15s',
            background: selectedPatterns.includes(p.id) ? 'var(--purple)' : 'var(--bg-card)',
            color: selectedPatterns.includes(p.id) ? '#fff' : 'var(--text-secondary)',
            border: selectedPatterns.includes(p.id) ? '1px solid var(--purple)' : '1px solid var(--border)',
          }}>
            {p.name}
          </button>
        ))}
      </div>
      <Button size="lg" onClick={handleStart}>
        {selectedPatterns.length === 0 ? 'Jugar amb tots els patrons' : `Jugar amb ${selectedPatterns.length} patró${selectedPatterns.length > 1 ? 'ns' : ''}`}
      </Button>
    </div>
  );

  if (!session) return null;

  const isFinished = session.finishedAt !== undefined;

  if (isFinished) {
    const result = getResult()!;
    return (
      <div className="container anim-fade-up" style={{ padding: '3rem 1.5rem', maxWidth: '600px', textAlign: 'center' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>{result.score >= 80 ? '🏆' : result.score >= 50 ? '⚡' : '💪'}</div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>{result.score}%</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>{result.correct} de {result.total} respostes correctes</p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button onClick={() => { resetQuiz(); setShowSetup(true); }}>Tornar a jugar</Button>
          <Button variant="outline" onClick={() => onNavigate('home')}>Inici</Button>
        </div>
      </div>
    );
  }

  const currentQ = session.questions[session.currentIndex];
  const progress = ((session.currentIndex) / session.questions.length) * 100;

  return (
    <div className="container" style={{ padding: '2rem 1.5rem', maxWidth: '680px' }}>
      {/* Progress bar */}
      <div style={{ height: '4px', background: 'var(--bg-card)', borderRadius: '2px', marginBottom: '2rem', overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${progress}%`, background: 'var(--purple)', borderRadius: '2px', transition: 'width .3s ease' }} />
      </div>

      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
        Pregunta {session.currentIndex + 1} de {session.questions.length}
      </div>

      <div className="anim-fade-up" key={currentQ.id} style={{
        background: 'var(--bg-card)', border: '1px solid var(--border)',
        borderRadius: 'var(--radius)', padding: '2rem', marginBottom: '1.5rem',
      }}>
        <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 600, lineHeight: 1.5, marginBottom: '1.5rem' }}>
          {currentQ.question}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {currentQ.options.map(opt => {
            const isCorrect = opt.id === currentQ.correctOptionId;
            const isSelected = answered === opt.id;
            let bg = 'var(--bg)';
            let border = 'var(--border)';
            let color = 'var(--text-primary)';
            if (answered) {
              if (isCorrect) { bg = 'rgba(16,185,129,0.12)'; border = 'rgba(16,185,129,0.6)'; color = '#10b981'; }
              else if (isSelected) { bg = 'rgba(236,72,153,0.12)'; border = 'rgba(236,72,153,0.5)'; color = '#ec4899'; }
            }
            return (
              <button key={opt.id} onClick={() => handleAnswer(opt.id)} disabled={!!answered} style={{
                background: bg, border: `1px solid ${border}`, borderRadius: 'var(--radius-sm)',
                padding: '0.85rem 1.2rem', textAlign: 'left', cursor: answered ? 'default' : 'pointer',
                color, fontFamily: 'var(--font-body)', fontSize: '0.92rem', lineHeight: 1.4,
                transition: 'all .2s', fontWeight: isSelected || (answered && isCorrect) ? 600 : 400,
              }}>
                {opt.text}
              </button>
            );
          })}
        </div>

        {answered && (
          <div className="anim-fade-up" style={{
            marginTop: '1.25rem', padding: '1rem', borderRadius: 'var(--radius-sm)',
            background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.2)',
            fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6,
          }}>
            💡 {currentQ.explanation}
          </div>
        )}
      </div>

      {answered && (
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button onClick={handleNext}>
            {session.currentIndex + 1 >= session.questions.length ? 'Veure resultats' : 'Següent pregunta →'}
          </Button>
        </div>
      )}
    </div>
  );
};
