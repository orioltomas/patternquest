import React from 'react';
import { PatternCategory } from '@/types';

interface BadgeProps {
  category: PatternCategory;
}

const labels: Record<PatternCategory, string> = {
  creational: 'Creacional',
  structural: 'Estructural',
  behavioral: 'Comportament',
};

export const Badge: React.FC<BadgeProps> = ({ category }) => (
  <span style={{
    display: 'inline-block',
    fontSize: '0.7rem',
    fontWeight: 600,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    padding: '3px 10px',
    borderRadius: '99px',
    border: `1px solid currentColor`,
    opacity: 0.9,
  }} className={`cat-${category}`}>
    {labels[category]}
  </span>
);
