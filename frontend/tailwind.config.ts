import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      colors: {
        sand: {
          50: '#fdf8f0',
          100: '#f8edda',
          200: '#f0d9af',
          300: '#e5be7e',
          400: '#d9a04e',
          500: '#cc8530',
          600: '#b86c25',
          700: '#985420',
          800: '#7a4420',
          900: '#64391e',
        },
        ocean: {
          50: '#f0fbff',
          100: '#e0f5fe',
          200: '#baeafe',
          300: '#7dd8fc',
          400: '#37bef6',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        palm: {
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
        },
        dusk: {
          900: '#0a0e1a',
          800: '#0f1525',
          700: '#141d30',
          600: '#1a253d',
          500: '#243050',
        },
        coral: {
          400: '#fb7185',
          500: '#f43f5e',
        },
        amber: {
          400: '#fbbf24',
          500: '#f59e0b',
        }
      },
      backgroundImage: {
        'goa-gradient': 'linear-gradient(135deg, #0a0e1a 0%, #0f1525 40%, #141d30 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)',
        'ocean-glow': 'radial-gradient(ellipse at top, rgba(14,165,233,0.15) 0%, transparent 60%)',
        'sand-glow': 'radial-gradient(ellipse at bottom right, rgba(204,133,48,0.12) 0%, transparent 60%)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'fade-in': 'fadeIn 0.4s ease forwards',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'wave': 'wave 8s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        wave: {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(-5%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      boxShadow: {
        'ocean': '0 0 40px rgba(14,165,233,0.15)',
        'sand': '0 0 40px rgba(204,133,48,0.15)',
        'card': '0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)',
        'card-hover': '0 8px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)',
      },
    },
  },
  plugins: [],
};

export default config;
