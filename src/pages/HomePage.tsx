import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

const MODES = [
  {
    icon: '🧠',
    label: 'Mode Quiz',
    desc: 'Posa a prova els teus coneixements amb preguntes sobre patrons GoF.',
    page: 'quiz',
    badge: 'Interactiu',
    comingSoon: false,
  },
  {
    icon: '📚',
    label: 'Explorador',
    desc: "Navega tots els patrons, llegeix la seva intenció i casos d'ús.",
    page: 'patterns',
    badge: 'Referència',
    comingSoon: false,
  },
  {
    icon: '🔍',
    label: 'Detector',
    desc: "Descriu un problema i descobreix quin patró l'encaixa millor.",
    page: 'detector',
    badge: 'Eina',
    comingSoon: true,
  },
];

const STATS = [
  { value: '23', label: 'Patrons GoF' },
  { value: '3', label: 'Categories' },
  { value: '10+', label: 'Preguntes' },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className="h-screen flex flex-col items-center justify-center px-6 py-8 relative overflow-hidden">
      {/* Background glows */}
      <div
        className="fixed pointer-events-none"
        style={{
          top: '-5%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '900px',
          height: '500px',
          borderRadius: '50%',
          background:
            'radial-gradient(ellipse, rgba(139,92,246,0.15) 0%, transparent 65%)',
          zIndex: 0,
        }}
      />
      <div
        className="fixed pointer-events-none"
        style={{
          bottom: '0',
          right: '10%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background:
            'radial-gradient(ellipse, rgba(236,72,153,0.07) 0%, transparent 70%)',
          zIndex: 0,
        }}
      />

      <div className="relative z-10 w-full max-w-3xl anim-fade-up">
        {/* Hero */}
        <div className="text-center mb-8">
          {/* Logo badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 text-xs font-semibold tracking-widest uppercase"
            style={{
              background: 'rgba(139,92,246,0.12)',
              border: '1px solid rgba(139,92,246,0.3)',
              color: 'var(--purple-light)',
            }}
          >
            <span>⚔️</span> Gang of Four
          </div>

          <h1
            className="font-display font-black mb-4"
            style={{
              fontSize: 'clamp(2rem, 6vw, 3.5rem)',
              lineHeight: 1.0,
              background:
                'linear-gradient(135deg, #f0eeff 0%, #a78bfa 55%, #ec4899 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '-0.02em',
            }}
          >
            PatternQuest
          </h1>

          <p
            className="text-base leading-relaxed mb-6 max-w-md mx-auto"
            style={{ color: 'var(--text-secondary)' }}
          >
            Domina els patrons de disseny del{' '}
            <strong style={{ color: 'var(--text-primary)' }}>Gang of Four</strong>{' '}
            jugant. Qüestionaris, explorador i detecció intel·ligent.
          </p>

          {/* Stats row */}
          <div
            className="inline-flex items-center gap-0 rounded-2xl mb-6 overflow-hidden"
            style={{
              border: '1px solid var(--border)',
              background: 'var(--bg-card)',
            }}
          >
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className="flex flex-col items-center px-8 py-3"
                style={{
                  borderRight: i < STATS.length - 1 ? '1px solid var(--border)' : 'none',
                }}
              >
                <span
                  className="font-display font-black text-xl"
                  style={{ color: 'var(--purple-light)' }}
                >
                  {s.value}
                </span>
                <span className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" onClick={() => onNavigate('quiz')}>
              Comença a jugar →
            </Button>
            <Button
              size="lg"
              onClick={() => onNavigate('patterns')}
              style={{
                background: 'transparent',
                border: '1px solid var(--border)',
                color: 'var(--text-secondary)',
              }}
            >
              Explorar patrons
            </Button>
          </div>
        </div>

        {/* Mode cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {MODES.map((mode) => (
            <Card
              key={mode.page}
              className={`group transition-all duration-200 ${
                mode.comingSoon
                  ? 'opacity-60 cursor-not-allowed'
                  : 'cursor-pointer hover:border-[var(--border-active)] hover:bg-[var(--bg-card-hover)] hover:-translate-y-0.5'
              }`}
              style={{
                background: 'var(--bg-card)',
                boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
              }}
              onClick={() => !mode.comingSoon && onNavigate(mode.page)}
            >
              <CardContent className="pt-5 pb-4">
                <div className="text-3xl mb-3">{mode.icon}</div>
                <div className="flex flex-wrap items-center gap-1.5 mb-2">
                  <span
                    className="font-display font-bold text-sm"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {mode.label}
                  </span>
                  {mode.comingSoon ? (
                    <span
                      className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider"
                      style={{
                        background: 'rgba(236,72,153,0.12)',
                        border: '1px solid rgba(236,72,153,0.35)',
                        color: '#f472b6',
                      }}
                    >
                      Pròximament
                    </span>
                  ) : (
                    <Badge variant="default" className="text-[10px]">
                      {mode.badge}
                    </Badge>
                  )}
                </div>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {mode.desc}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Footer */}
        <p className="text-center text-xs" style={{ color: 'var(--text-muted)' }}>
          Basat en el catàleg de{' '}
          <a
            href="https://refactoring.guru/design-patterns"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--purple-light)' }}
            className="hover:underline"
          >
            refactoring.guru
          </a>
        </p>
      </div>
    </div>
  );
};
