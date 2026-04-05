import React, { useState } from 'react';
import { useDetector } from '@/hooks/useDetector';
import { CategoryBadge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface DetectorPageProps { onNavigate: (page: string) => void; }

export const DetectorPage: React.FC<DetectorPageProps> = ({ onNavigate }) => {
  const [input, setInput] = useState('');
  const { results, loading, detect, reset } = useDetector();
  const [submitted, setSubmitted] = useState(false);

  const handleDetect = () => {
    if (!input.trim()) return;
    detect(input);
    setSubmitted(true);
  };

  const handleReset = () => { setInput(''); reset(); setSubmitted(false); };

  return (
    <div className="container" style={{ padding: '3rem 1.5rem', maxWidth: '720px' }}>
      <Button variant="ghost" size="sm" onClick={() => onNavigate('home')} style={{ marginBottom: '2rem' }}>← Tornar</Button>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>🔍 Detector de patrons</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: 1.7 }}>
        Descriu el teu cas d'ús en llenguatge natural i el sistema suggerirà quins patrons de disseny podries aplicar.
      </p>

      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem', marginBottom: '1.5rem' }}>
        <textarea
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Exemple: Necessito que quan canviï l'estat d'una comanda, diverses parts del sistema (email, SMS, dashboard) es notifiquin automàticament..."
          rows={5}
          style={{
            width: '100%', background: 'transparent', border: 'none', outline: 'none',
            color: 'var(--text-primary)', fontFamily: 'var(--font-body)', fontSize: '0.95rem',
            lineHeight: 1.7, resize: 'vertical',
          }}
        />
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
          {submitted && <Button variant="ghost" size="sm" onClick={handleReset}>Netejar</Button>}
          <Button onClick={handleDetect} disabled={loading || !input.trim()}>
            {loading ? 'Analitzant...' : 'Detectar patrons'}
          </Button>
        </div>
      </div>

      {submitted && !loading && results.length === 0 && (
        <div className="anim-fade-up" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
          No s'han trobat patrons coincidents. Intenta ser més específic o usa termes tècnics.
        </div>
      )}

      {results.length > 0 && (
        <div className="anim-fade-up">
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-secondary)', fontSize: '0.85rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            Patrons suggerits
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {results.map(({ pattern, confidence, reasoning }) => (
              <div key={pattern.id} style={{
                background: 'var(--bg-card)', border: '1px solid var(--border)',
                borderRadius: 'var(--radius)', padding: '1.5rem',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem' }}>{pattern.name}</span>
                    <CategoryBadge category={pattern.category} />
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Confiança: <span style={{ color: confidence > 0.5 ? 'var(--green)' : 'var(--amber)', fontWeight: 600 }}>
                      {Math.round(confidence * 100)}%
                    </span>
                  </div>
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '0.75rem' }}>{reasoning}</p>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <Button size="sm" variant="outline" onClick={() => onNavigate(`pattern/${pattern.id}`)}>
                    Veure documentació
                  </Button>
                  <a href={pattern.refactoringGuruUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                    <Button size="sm" variant="ghost">Refactoring.guru ↗</Button>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
