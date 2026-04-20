import React, { useState } from 'react';
import { patterns } from '@/data/patterns';
import { PatternCategory } from '@/types';
import { CategoryBadge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface PatternsPageProps { onNavigate: (page: string) => void; }

const CATEGORIES: { id: PatternCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'Tots' },
  { id: 'creational', label: 'Creacionals' },
  { id: 'structural', label: 'Estructurals' },
  { id: 'behavioral', label: 'Comportament' },
];

export const PatternsPage: React.FC<PatternsPageProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<PatternCategory | 'all'>('all');

  const visible = filter === 'all' ? patterns : patterns.filter(p => p.category === filter);

  return (
    <div className="container" style={{ padding: '3rem 1.5rem', maxWidth: '900px' }}>
      <Button variant="ghost" size="sm" onClick={() => onNavigate('home')} style={{ marginBottom: '2rem' }}>← Tornar</Button>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>📚 Explorador de patrons</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>{patterns.length} patrons disponibles</p>

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        {CATEGORIES.map(cat => (
          <button key={cat.id} onClick={() => setFilter(cat.id)} style={{
            padding: '6px 16px', borderRadius: '99px', cursor: 'pointer',
            fontFamily: 'var(--font-body)', fontSize: '0.85rem', fontWeight: 500,
            background: filter === cat.id ? 'var(--purple)' : 'var(--bg-card)',
            color: filter === cat.id ? '#fff' : 'var(--text-secondary)',
            border: filter === cat.id ? '1px solid var(--purple)' : '1px solid var(--border)',
            transition: 'all .15s',
          }}>
            {cat.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem' }}>
        {visible.map(p => (
          <button key={p.id} onClick={() => onNavigate(`pattern/${p.id}`)} style={{
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius)', padding: '1.25rem', textAlign: 'left',
            cursor: 'pointer', transition: 'all .2s', color: 'var(--text-primary)',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-active)'; (e.currentTarget as HTMLElement).style.background = 'var(--bg-card-hover)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLElement).style.background = 'var(--bg-card)'; }}
          >
            <div style={{ marginBottom: '0.6rem' }}><CategoryBadge category={p.category} /></div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.5rem' }}>{p.name}</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{p.summary}</div>
          </button>
        ))}
      </div>
    </div>
  );
};
