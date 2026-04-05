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
  },
  {
    icon: '📚',
    label: 'Explorador',
    desc: 'Navega tots els patrons, llegeix la seva intenció i casos d\'ús.',
    page: 'patterns',
    badge: 'Referència',
  },
  {
    icon: '🔍',
    label: 'Detector',
    desc: 'Descriu un problema i descobreix quin patró l\'encaixa millor.',
    page: 'detector',
    badge: 'Eina',
  },
];

const STATS = [
  { value: '23', label: 'Patrons GoF' },
  { value: '3', label: 'Categories' },
  { value: '10+', label: 'Preguntes' },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden">
      {/* Background glow */}
      <div
        className="fixed pointer-events-none"
        style={{
          top: '10%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '700px',
          height: '400px',
          borderRadius: '50%',
          background:
            'radial-gradient(ellipse, rgba(139,92,246,0.12) 0%, transparent 70%)',
          zIndex: 0,
        }}
      />

      <div className="relative z-10 w-full max-w-2xl anim-fade-up">
        {/* Hero */}
        <div className="text-center mb-12">
          <div className="text-6xl mb-4">⚔️</div>
          <h1
            className="font-display font-black mb-4"
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 4rem)',
              lineHeight: 1.05,
              background:
                'linear-gradient(135deg, #f0eeff 0%, #a78bfa 60%, #ec4899 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            PatternQuest
          </h1>
          <p
            className="text-lg leading-relaxed mb-6"
            style={{ color: 'var(--text-secondary)' }}
          >
            Domina els patrons de disseny del{' '}
            <strong style={{ color: 'var(--text-primary)' }}>Gang of Four</strong>{' '}
            jugant.
            <br />
            Qüestionaris, explorador i detecció intel·ligent de patrons.
          </p>

          {/* Stats row */}
          <div className="flex items-center justify-center gap-8 mb-8">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <div
                  className="font-display font-black text-2xl"
                  style={{ color: 'var(--purple-light)' }}
                >
                  {s.value}
                </div>
                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          <Button size="lg" onClick={() => onNavigate('quiz')}>
            Comença a jugar →
          </Button>
        </div>

        {/* Mode cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {MODES.map((mode) => (
            <Card
              key={mode.page}
              className="cursor-pointer hover:border-[var(--border-active)] hover:bg-[var(--bg-card-hover)] group"
              onClick={() => onNavigate(mode.page)}
            >
              <CardContent className="pt-6">
                <div className="text-3xl mb-3">{mode.icon}</div>
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="font-display font-bold text-base"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {mode.label}
                  </span>
                  <Badge variant="default" className="text-[10px]">
                    {mode.badge}
                  </Badge>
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
