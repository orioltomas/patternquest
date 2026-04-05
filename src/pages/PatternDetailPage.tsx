import React from 'react';
import { getPatternById } from '@/data/patterns';
import { CategoryBadge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface PatternDetailPageProps {
  patternId: string;
  onNavigate: (page: string) => void;
}

export const PatternDetailPage: React.FC<PatternDetailPageProps> = ({ patternId, onNavigate }) => {
  const pattern = getPatternById(patternId);
  if (!pattern) return <div className="container" style={{ padding: '3rem' }}>Patró no trobat.</div>;

  return (
    <div className="container anim-fade-up" style={{ padding: '3rem 1.5rem', maxWidth: '720px' }}>
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        <Button variant="ghost" size="sm" onClick={() => onNavigate('patterns')}>← Explorador</Button>
        <Button variant="ghost" size="sm" onClick={() => onNavigate('home')}>Inici</Button>
      </div>

      <div style={{ marginBottom: '1rem' }}><CategoryBadge category={pattern.category} /></div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.75rem' }}>
        {pattern.name}
      </h1>
      <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '2rem' }}>
        {pattern.summary}
      </p>

      <Section title="Intenció">
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{pattern.intent}</p>
      </Section>

      <Section title="Casos d'ús">
        <ul style={{ paddingLeft: '1.2rem', color: 'var(--text-secondary)', lineHeight: 2 }}>
          {pattern.useCases.map((uc, i) => <li key={i}>{uc}</li>)}
        </ul>
      </Section>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
        <Section title="✅ Avantatges">
          <ul style={{ paddingLeft: '1.1rem', color: 'var(--text-secondary)', lineHeight: 2, fontSize: '0.88rem' }}>
            {pattern.pros.map((p, i) => <li key={i}>{p}</li>)}
          </ul>
        </Section>
        <Section title="⚠️ Inconvenients">
          <ul style={{ paddingLeft: '1.1rem', color: 'var(--text-secondary)', lineHeight: 2, fontSize: '0.88rem' }}>
            {pattern.cons.map((c, i) => <li key={i}>{c}</li>)}
          </ul>
        </Section>
      </div>

      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        <Button onClick={() => onNavigate(`quiz-pattern/${pattern.id}`)}>🧠 Practicar aquest patró</Button>
        <a href={pattern.refactoringGuruUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
          <Button variant="outline">Veure a refactoring.guru ↗</Button>
        </a>
      </div>
    </div>
  );
};

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div style={{ marginBottom: '1.75rem' }}>
    <h3 style={{
      fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.78rem',
      letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)',
      marginBottom: '0.6rem',
    }}>{title}</h3>
    {children}
  </div>
);
