/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Core brand palette
        brand: {
          black:   '#000000',
          white:   '#FFFFFF',
          purple:  '#6366F1',
          'purple-light': '#818CF8',
          'purple-dark':  '#4F46E5',
          blue:    '#38BDF8',
          'blue-light':   '#7DD3FC',
          'blue-dark':    '#0EA5E9',
        },
        // Neutral surface scale
        surface: {
          0:  '#000000',
          1:  '#080808',
          2:  '#0F0F0F',
          3:  '#141414',
          4:  '#1A1A1A',
          5:  '#222222',
          6:  '#2A2A2A',
          7:  '#333333',
        },
        // Text hierarchy
        ink: {
          primary:   'rgba(255,255,255,0.95)',
          secondary: 'rgba(255,255,255,0.65)',
          tertiary:  'rgba(255,255,255,0.40)',
          disabled:  'rgba(255,255,255,0.20)',
        },
      },

      fontFamily: {
        display: ['Satoshi', 'Inter', 'system-ui', 'sans-serif'],
        body:    ['Inter', 'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'Fira Code', 'monospace'],
      },

      fontSize: {
        '2xs': ['0.625rem',  { lineHeight: '1rem' }],
        xs:    ['0.75rem',   { lineHeight: '1.25rem' }],
        sm:    ['0.875rem',  { lineHeight: '1.375rem' }],
        base:  ['1rem',      { lineHeight: '1.625rem' }],
        lg:    ['1.125rem',  { lineHeight: '1.75rem' }],
        xl:    ['1.25rem',   { lineHeight: '1.875rem' }],
        '2xl': ['1.5rem',    { lineHeight: '2rem' }],
        '3xl': ['1.875rem',  { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem',   { lineHeight: '2.625rem' }],
        '5xl': ['3rem',      { lineHeight: '3.375rem' }],
        '6xl': ['3.75rem',   { lineHeight: '4.125rem' }],
        '7xl': ['4.5rem',    { lineHeight: '4.875rem' }],
        '8xl': ['6rem',      { lineHeight: '6.375rem' }],
        '9xl': ['8rem',      { lineHeight: '8.5rem' }],
      },

      letterSpacing: {
        tightest: '-0.05em',
        tighter:  '-0.03em',
        tight:    '-0.02em',
        snug:     '-0.01em',
        normal:   '0em',
        wide:     '0.02em',
        wider:    '0.06em',
        widest:   '0.12em',
      },

      spacing: {
        section: '120px',
        'section-sm': '80px',
        'section-xs': '60px',
      },

      maxWidth: {
        container: '1280px',
        prose:     '72ch',
        narrow:    '48ch',
      },

      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
        '6xl': '3rem',
      },

      backdropBlur: {
        xs:  '4px',
        sm:  '8px',
        md:  '12px',
        lg:  '20px',
        xl:  '32px',
        '2xl': '48px',
      },

      boxShadow: {
        'glass':      '0 8px 32px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.08)',
        'glass-lg':   '0 20px 60px rgba(0,0,0,0.20), inset 0 1px 0 rgba(255,255,255,0.08)',
        'glass-xl':   '0 40px 80px rgba(0,0,0,0.30), inset 0 1px 0 rgba(255,255,255,0.10)',
        'glow-purple':'0 0 40px rgba(99,102,241,0.35)',
        'glow-blue':  '0 0 40px rgba(56,189,248,0.35)',
        'glow-sm':    '0 0 20px rgba(99,102,241,0.20)',
        'inner-glow': 'inset 0 1px 0 rgba(255,255,255,0.10)',
        'elevation-1':'0 2px 8px rgba(0,0,0,0.24)',
        'elevation-2':'0 8px 24px rgba(0,0,0,0.32)',
        'elevation-3':'0 20px 48px rgba(0,0,0,0.40)',
      },

      backgroundImage: {
        // Brand gradients
        'gradient-brand':  'linear-gradient(135deg, #6366F1 0%, #38BDF8 100%)',
        'gradient-purple': 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
        'gradient-radial': 'radial-gradient(ellipse at center, var(--tw-gradient-stops))',
        'gradient-conic':  'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        // Glass surface
        'glass-surface': 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
        // Noise texture overlay (CSS trick)
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },

      animation: {
        'float':        'float 6s ease-in-out infinite',
        'float-slow':   'float 9s ease-in-out infinite',
        'pulse-glow':   'pulseGlow 3s ease-in-out infinite',
        'gradient-x':   'gradientX 8s ease infinite',
        'spin-slow':    'spin 20s linear infinite',
        'marquee':      'marquee 30s linear infinite',
        'marquee-rev':  'marqueeReverse 30s linear infinite',
        'shimmer':      'shimmer 2.5s linear infinite',
      },

      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-20px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.5', transform: 'scale(1)' },
          '50%':      { opacity: '0.9', transform: 'scale(1.08)' },
        },
        gradientX: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%':      { backgroundPosition: '100% 50%' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeReverse: {
          '0%':   { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition:  '200% 0' },
        },
      },

      transitionTimingFunction: {
        'premium':  'cubic-bezier(0.25, 0.1, 0.25, 1)',
        'spring':   'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        'smooth':   'cubic-bezier(0.4, 0, 0.2, 1)',
        'entrance': 'cubic-bezier(0.0, 0.0, 0.2, 1)',
        'exit':     'cubic-bezier(0.4, 0.0, 1, 1)',
      },

      transitionDuration: {
        fast:   '150ms',
        base:   '250ms',
        slow:   '400ms',
        slower: '600ms',
        slowest:'800ms',
      },

      zIndex: {
        behind:  '-1',
        base:     '0',
        raised:  '10',
        overlay: '20',
        modal:   '30',
        toast:   '40',
        nav:     '50',
        cursor:  '100',
      },
    },
  },
  plugins: [],
}
