import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { type PatternCategory } from '@/types';

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-[var(--bg-card)] text-[var(--text-secondary)] border border-[var(--border)]',
        creational:
          'bg-amber-500/10 text-amber-400 border border-amber-500/30',
        structural:
          'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30',
        behavioral:
          'bg-violet-500/10 text-violet-400 border border-violet-500/30',
        success: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30',
        error: 'bg-pink-500/10 text-pink-400 border border-pink-500/30',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

// Convenience wrapper for pattern category badges
const CATEGORY_VARIANT: Record<PatternCategory, 'creational' | 'structural' | 'behavioral'> = {
  creational: 'creational',
  structural: 'structural',
  behavioral: 'behavioral',
};
const CATEGORY_LABEL: Record<PatternCategory, string> = {
  creational: 'Creacional',
  structural: 'Estructural',
  behavioral: 'Comportament',
};
function CategoryBadge({ category }: { category: PatternCategory }) {
  return <Badge variant={CATEGORY_VARIANT[category]}>{CATEGORY_LABEL[category]}</Badge>;
}

export { Badge, CategoryBadge, badgeVariants };
