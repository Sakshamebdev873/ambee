import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './context/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        head: ['var(--font-head)', 'Space Grotesk', 'sans-serif'],
        body: ['var(--font-body)', 'DM Sans', 'sans-serif'],
      },
      colors: {
        /* shared */
        accent: {
          DEFAULT: 'var(--accent)',
          dim:     'var(--accent-dim)',
          glow:    'var(--accent-glow)',
        },
        /* surfaces */
        bg:       'var(--bg)',
        bg2:      'var(--bg2)',
        bg3:      'var(--bg3)',
        surface:  'var(--surface)',
        surface2: 'var(--surface2)',
        /* text */
        primary:  'var(--text)',
        muted:    'var(--text2)',
        subtle:   'var(--text3)',
        /* semantic */
        success:  'var(--green)',
        danger:   'var(--red)',
        info:     'var(--blue)',
        purple:   'var(--purple)',
      },
      borderColor: {
        DEFAULT: 'var(--border)',
        strong:  'var(--border2)',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        hero: 'var(--shadow-hero)',
      },
      maxWidth: {
        page: '1200px',
      },
      height: {
        nav: 'var(--nav-h)',
      },
      spacing: {
        nav: 'var(--nav-h)',
      },
      backgroundImage: {
        'gradient-accent': 'linear-gradient(135deg, var(--accent) 0%, #f7c75a 100%)',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        pulse2: {
          '0%,100%': { opacity: '1', transform: 'scale(1)' },
          '50%':     { opacity: '0.5', transform: 'scale(0.8)' },
        },
        ticker: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        fadeUp:  'fadeUp 0.7s ease forwards',
        pulse2:  'pulse2 2s infinite',
        ticker:  'ticker 32s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
