import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary', size = 'md', children, style, ...props
}) => {
  const base: React.CSSProperties = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
    fontFamily: 'var(--font-display)', fontWeight: 700, cursor: 'pointer',
    border: 'none', borderRadius: 'var(--radius-sm)', transition: 'all .2s ease',
    fontSize: size === 'sm' ? '0.8rem' : size === 'lg' ? '1rem' : '0.9rem',
    padding: size === 'sm' ? '6px 14px' : size === 'lg' ? '14px 28px' : '10px 20px',
  };

  const variants: Record<string, React.CSSProperties> = {
    primary: { background: 'var(--purple)', color: '#fff' },
    ghost:   { background: 'transparent', color: 'var(--text-secondary)' },
    outline: { background: 'transparent', color: 'var(--purple-light)', border: '1px solid var(--border-active)' },
  };

  return (
    <button style={{ ...base, ...variants[variant], ...style }} {...props}>
      {children}
    </button>
  );
};
