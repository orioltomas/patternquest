import React from 'react';
import { Button } from '@/components/ui/Button';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem', textAlign: 'center' }}>
      {/* Background glow */}
      <div style={{
        position: 'fixed', top: '20%', left: '50%', transform: 'translateX(-50%)',
        width: '600px', height: '300px', borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(139,92,246,0.15) 0%, transparent 70%)',
        pointerEvents: 'none', zIndex: 0,
      }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '680px' }} className="anim-fade-up">
        {/* Logo */}
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>⚔️</div>
        <h1 style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 6vw, 4rem)',
          fontWeight: 800, lineHeight: 1.05, marginBottom: '1rem',
          background: 'linear-gradient(135deg, #f0eeff 0%, #a78bfa 60%, #ec4899 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>
          PatternQuest
        </h1>
        <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '3rem' }}>
          Domina els patrons de disseny del <strong style={{ color: 'var(--text-primary)' }}>Gang of Four</strong> jugant.<br />
          Qüestionaris, reptes i detecció intel·ligent de patrons.
        </p>

        {/* CTA Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2.5rem' }}>
          {[
            { icon: '🧠', label: 'Mode Quiz', desc: 'Posa a prova els teus coneixements', page: 'quiz' },
            { icon: '🔍', label: 'Detector', desc: 'Descriu un cas d\'ús, troba el patró', page: 'detector' },
            { icon: '📚', label: 'Explorador', desc: 'Navega tots els patrons', page: 'patterns' },
          ].map(card => (
            <button key={card.page} onClick={() => onNavigate(card.page)} style={{
              background: 'var(--bg-card)', border: '1px solid var(--border)',
              borderRadius: 'var(--radius)', padding: '1.5rem 1rem', cursor: 'pointer',
              textAlign: 'left', transition: 'all .2s ease', color: 'var(--text-primary)',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-active)'; (e.currentTarget as HTMLElement).style.background = 'var(--bg-card-hover)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLElement).style.background = 'var(--bg-card)'; }}
            >
              <div style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>{card.icon}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '0.3rem' }}>{card.label}</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{card.desc}</div>
            </button>
          ))}
        </div>

        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          Basat en el catàleg de{' '}
          <a href="https://refactoring.guru/design-patterns" target="_blank" rel="noopener noreferrer"
            style={{ color: 'var(--purple-light)', textDecoration: 'none' }}>
            refactoring.guru
          </a>
        </p>
      </div>
    </div>
  );
};
