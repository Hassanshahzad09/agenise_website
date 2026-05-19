/**
 * AGENISE — Framer Motion Animation Variants
 */

// ─── Easing Curves ────────────────────────────────────────────────────────────
export const ease = {
  premium:  [0.25, 0.1, 0.25, 1],
  spring:   [0.175, 0.885, 0.32, 1.275],
  smooth:   [0.4, 0, 0.2, 1],
  entrance: [0.0, 0.0, 0.2, 1],
  exit:     [0.4, 0.0, 1, 1],
  snappy:   [0.2, 0, 0, 1],
}

// ─── Duration Presets ─────────────────────────────────────────────────────────
export const dur = {
  fast: 0.15, base: 0.25, slow: 0.4, slower: 0.6, slowest: 0.8,
}

// ─── Viewport Defaults ────────────────────────────────────────────────────────
export const viewportDefaults = { once: true, margin: '-80px' }

// ─── Core Variants ────────────────────────────────────────────────────────────
export const fadeUp = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0,  transition: { duration: dur.slowest, ease: ease.premium } },
  exit:    { opacity: 0, y: -20, transition: { duration: dur.slow,    ease: ease.exit } },
}

export const fadeIn = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: dur.slower, ease: ease.smooth } },
  exit:    { opacity: 0, transition: { duration: dur.slow,   ease: ease.exit   } },
}

export const fadeDown = {
  hidden:  { opacity: 0, y: -30 },
  visible: { opacity: 1, y: 0,  transition: { duration: dur.slowest, ease: ease.premium } },
}

export const fadeLeft = {
  hidden:  { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0,  transition: { duration: dur.slowest, ease: ease.premium } },
}

export const fadeRight = {
  hidden:  { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0,  transition: { duration: dur.slowest, ease: ease.premium } },
}

export const scaleReveal = {
  hidden:  { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1,   transition: { duration: dur.slowest, ease: ease.premium } },
  exit:    { opacity: 0, scale: 0.95, transition: { duration: dur.slow,   ease: ease.exit    } },
}

export const blurReveal = {
  hidden:  { opacity: 0, filter: 'blur(12px)', y: 10 },
  visible: { opacity: 1, filter: 'blur(0px)',  y: 0,  transition: { duration: dur.slowest, ease: ease.premium } },
}

// ─── Stagger ──────────────────────────────────────────────────────────────────
export const staggerContainer = (staggerChildren = 0.1, delayChildren = 0) => ({
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren, delayChildren } },
})

export const staggerItem = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0,  transition: { duration: dur.slower, ease: ease.premium } },
}

export const wordStagger = {
  hidden:  { opacity: 0, y: 20, skewY: 3 },
  visible: { opacity: 1, y: 0,  skewY: 0, transition: { duration: dur.slower, ease: ease.premium } },
}

// ─── Hover ────────────────────────────────────────────────────────────────────
export const hoverLift = {
  rest:  { scale: 1,    y: 0,  transition: { duration: dur.base,  ease: ease.smooth  } },
  hover: { scale: 1.03, y: -4, transition: { duration: dur.base,  ease: ease.premium } },
  tap:   { scale: 0.97, y: 0,  transition: { duration: dur.fast                      } },
}

export const hoverScale = {
  rest:  { scale: 1    },
  hover: { scale: 1.03 },
  tap:   { scale: 0.97 },
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export const pageTransition = {
  hidden:  { opacity: 0, y: 8  },
  visible: { opacity: 1, y: 0, transition: { duration: dur.slower, ease: ease.entrance } },
  exit:    { opacity: 0, y: -8, transition: { duration: dur.slow,  ease: ease.exit     } },
}
