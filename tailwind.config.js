/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: 'var(--bg)',
        card: {
          DEFAULT: 'var(--bg-card)',
          hover: 'var(--bg-card-hover)',
        },
        border: {
          DEFAULT: 'var(--border)',
          active: 'var(--border-active)',
        },
        primary: {
          DEFAULT: 'var(--purple)',
          light: 'var(--purple-light)',
          foreground: '#ffffff',
        },
        secondary: {
          DEFAULT: 'var(--text-secondary)',
        },
        muted: {
          DEFAULT: 'var(--text-muted)',
        },
        foreground: 'var(--text-primary)',
        destructive: 'var(--pink)',
        success: 'var(--green)',
        warning: 'var(--amber)',
        creational: 'var(--creational)',
        structural: 'var(--structural)',
        behavioral: 'var(--behavioral)',
      },
      borderRadius: {
        DEFAULT: 'var(--radius)',
        sm: 'var(--radius-sm)',
        lg: 'var(--radius)',
        md: 'var(--radius-sm)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
