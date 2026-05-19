/**
 * AGENISE — Design Tokens (JS)
 * Single source of truth for all design values.
 * Mirrors tailwind.config.js for use inside JS/JSX logic.
 */

export const colors = {
  brand: {
    purple:      '#6366F1',
    purpleLight: '#818CF8',
    purpleDark:  '#4F46E5',
    blue:        '#38BDF8',
    blueLight:   '#7DD3FC',
    blueDark:    '#0EA5E9',
    black:       '#000000',
    white:       '#FFFFFF',
  },
  surface: {
    0: '#000000',
    1: '#080808',
    2: '#0F0F0F',
    3: '#141414',
    4: '#1A1A1A',
    5: '#222222',
    6: '#2A2A2A',
    7: '#333333',
  },
  ink: {
    primary:   'rgba(255,255,255,0.95)',
    secondary: 'rgba(255,255,255,0.65)',
    tertiary:  'rgba(255,255,255,0.40)',
    disabled:  'rgba(255,255,255,0.20)',
  },
}

export const typography = {
  family: {
    display: "'Satoshi', 'Inter', system-ui, sans-serif",
    body:    "'Inter', system-ui, sans-serif",
    mono:    "'JetBrains Mono', 'Fira Code', monospace",
  },
  weight: {
    light:    300,
    regular:  400,
    medium:   500,
    semibold: 600,
    bold:     700,
    extrabold:800,
    black:    900,
  },
  tracking: {
    tightest: '-0.05em',
    tighter:  '-0.03em',
    tight:    '-0.02em',
    snug:     '-0.01em',
    normal:    '0em',
    wide:      '0.02em',
    wider:     '0.06em',
    widest:    '0.12em',
  },
}

export const spacing = {
  sectionPadding: '120px',
  sectionMd:      '80px',
  sectionSm:      '60px',
  containerWidth: '1280px',
  containerPx:    'clamp(1.25rem, 5vw, 2.5rem)',
}

export const glass = {
  bg:     'rgba(255,255,255,0.06)',
  bgMd:   'rgba(255,255,255,0.04)',
  border: 'rgba(255,255,255,0.10)',
  blur:   '20px',
  blurLg: '32px',
  shadow: '0 8px 32px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.08)',
}

export const gradients = {
  brand:  'linear-gradient(135deg, #6366F1 0%, #38BDF8 100%)',
  purple: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
  dark:   'linear-gradient(180deg, #000000 0%, #0F0F0F 100%)',
  glow:   'radial-gradient(ellipse at center, rgba(99,102,241,0.35) 0%, transparent 70%)',
}

export const shadows = {
  glass:       '0 8px 32px rgba(0,0,0,0.08)',
  glassLg:     '0 20px 60px rgba(0,0,0,0.20)',
  glowPurple:  '0 0 40px rgba(99,102,241,0.35)',
  glowBlue:    '0 0 40px rgba(56,189,248,0.35)',
  elevation1:  '0 2px 8px rgba(0,0,0,0.24)',
  elevation2:  '0 8px 24px rgba(0,0,0,0.32)',
  elevation3:  '0 20px 48px rgba(0,0,0,0.40)',
}

export const breakpoints = {
  sm:  '640px',
  md:  '768px',
  lg:  '1024px',
  xl:  '1280px',
  '2xl': '1536px',
}

export const zIndex = {
  behind:  -1,
  base:     0,
  raised:  10,
  overlay: 20,
  modal:   30,
  toast:   40,
  nav:     50,
  cursor: 100,
}
