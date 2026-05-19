import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Play, Sparkles, Shield, Cpu, Workflow } from 'lucide-react'
import { ease, dur } from '@/styles/animations'
import { useReducedMotion } from '@/hooks'
import HeroDashboard from './HeroDashboard'

/* ── Animation Variants ───────────────────────────────────────────────────── */

const badgeVariant = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.6, ease: ease.premium },
  },
}

const headlineVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.2 },
  },
}

const wordVariant = {
  hidden: { opacity: 0, y: 40, rotateX: 30 },
  visible: {
    opacity: 1, y: 0, rotateX: 0,
    transition: { duration: 0.8, ease: ease.premium },
  },
}

const subheadingVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.7, ease: ease.premium, delay: 0.6 },
  },
}

const ctaVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.6, ease: ease.premium, delay: 0.8 },
  },
}

const trustVariant = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.5, ease: ease.smooth, delay: 1.0 },
  },
}

const dashboardVariant = {
  hidden: { opacity: 0, scale: 0.94, y: 20 },
  visible: {
    opacity: 1, scale: 1, y: 0,
    transition: { duration: 1.0, ease: ease.premium, delay: 0.4 },
  },
}

/* ── Animated Gradient Blob ───────────────────────────────────────────────── */

function GradientBlob({ className, color, size, delay = 0 }) {
  const colors = {
    purple: 'rgba(99,102,241,0.18)',
    blue:   'rgba(56,189,248,0.14)',
    violet: 'rgba(139,92,246,0.12)',
  }
  return (
    <motion.div
      className={`absolute rounded-full pointer-events-none gpu ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(ellipse, ${colors[color] || colors.purple} 0%, transparent 70%)`,
        filter: 'blur(60px)',
      }}
      animate={{
        x: [0, 30, -20, 0],
        y: [0, -25, 15, 0],
        scale: [1, 1.08, 0.95, 1],
      }}
      transition={{
        duration: 12,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
      aria-hidden="true"
    />
  )
}

/* ── Hero Headline with Word Stagger ──────────────────────────────────────── */

function AnimatedHeadline() {
  const line1 = ['AI', 'Agents', 'That']
  const line2 = ['Run', 'Your', 'Business']
  const line3 = ['While', 'You', 'Focus', 'on', 'Growth']

  const gradientWords = new Set(['AI', 'Agents', 'Growth'])

  const renderWord = (word, idx) => {
    const isGradient = gradientWords.has(word)
    return (
      <motion.span
        key={`${word}-${idx}`}
        variants={wordVariant}
        className={`inline-block mr-[0.25em] ${isGradient ? 'text-gradient-dark' : 'text-[#0F172A]'}`}
        style={{ perspective: '600px' }}
      >
        {word}
      </motion.span>
    )
  }

  return (
    <motion.h1
      variants={headlineVariant}
      initial="hidden"
      animate="visible"
      className="font-display font-black text-clamp-hero leading-[1.05] tracking-[-0.03em] mb-6"
    >
      <span className="block">
        {line1.map(renderWord)}
      </span>
      <span className="block">
        {line2.map(renderWord)}
      </span>
      <span className="block">
        {line3.map(renderWord)}
      </span>
    </motion.h1>
  )
}

/* ── Trust Indicators ─────────────────────────────────────────────────────── */

const trustItems = [
  { icon: Shield,   label: 'Trusted Automation Partner' },
  { icon: Cpu,      label: 'AI-Powered Systems' },
  { icon: Workflow, label: 'Workflow Optimization' },
]

function TrustIndicators() {
  return (
    <motion.div
      variants={trustVariant}
      initial="hidden"
      animate="visible"
      className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-3"
    >
      {trustItems.map((item, i) => (
        <span key={i} className="trust-pill">
          <span className="trust-dot" style={{ animationDelay: `${i * 0.4}s` }} />
          <item.icon size={11} strokeWidth={2} aria-hidden="true" />
          {item.label}
        </span>
      ))}
    </motion.div>
  )
}

/* ── Main Hero Section ────────────────────────────────────────────────────── */

export default function Hero() {
  const prefersReduced = useReducedMotion()

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex items-center overflow-hidden"
      style={{ background: '#FFFFFF' }}
      aria-label="Hero section"
    >
      {/* ── Background Layer ────────────────────────────── */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        {/* Faint Grid */}
        <div className="absolute inset-0 hero-grid-bg opacity-60" />

        {/* Animated gradient blobs */}
        {!prefersReduced && (
          <>
            <GradientBlob color="purple" size={700} className="top-[-15%] left-[-10%]" delay={0} />
            <GradientBlob color="blue" size={500} className="top-[20%] right-[-8%]" delay={3} />
            <GradientBlob color="violet" size={400} className="bottom-[-10%] left-[30%]" delay={6} />
            <GradientBlob color="purple" size={300} className="top-[50%] left-[60%]" delay={2} />
          </>
        )}

        {/* Static fallback glow if reduced motion */}
        {prefersReduced && (
          <>
            <div
              className="absolute top-[-15%] left-[-10%] rounded-full"
              style={{
                width: 700, height: 700,
                background: 'radial-gradient(ellipse, rgba(99,102,241,0.12) 0%, transparent 70%)',
                filter: 'blur(60px)',
              }}
            />
            <div
              className="absolute top-[20%] right-[-8%] rounded-full"
              style={{
                width: 500, height: 500,
                background: 'radial-gradient(ellipse, rgba(56,189,248,0.10) 0%, transparent 70%)',
                filter: 'blur(60px)',
              }}
            />
          </>
        )}

        {/* Bottom fade to white */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40"
          style={{ background: 'linear-gradient(to top, #FFFFFF 0%, transparent 100%)' }}
        />
      </div>

      {/* ── Content ─────────────────────────────────────── */}
      <div className="container-agenise relative z-10 py-16 md:py-20 lg:py-section">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">

          {/* ── LEFT COLUMN: Text + CTAs ───────────────── */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">

            {/* Badge */}
            <motion.div
              variants={badgeVariant}
              initial="hidden"
              animate="visible"
            >
              <span className="hero-badge hero-badge-shimmer mb-8 inline-flex">
                <Sparkles size={14} strokeWidth={2.5} />
                AI Automation Agency
              </span>
            </motion.div>

            {/* Headline */}
            <AnimatedHeadline />

            {/* Subheading */}
            <motion.p
              variants={subheadingVariant}
              initial="hidden"
              animate="visible"
              className="text-base md:text-lg leading-relaxed max-w-xl mb-10"
              style={{ color: '#64748B' }}
            >
              Agenise builds intelligent AI systems, automations, websites,
              and apps that eliminate repetitive work and help businesses scale faster.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={ctaVariant}
              initial="hidden"
              animate="visible"
              className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-8 w-full sm:w-auto"
            >
              <motion.button
                className="btn-hero-dark"
                whileHover={{ y: -2, boxShadow: '0 8px 30px rgba(0,0,0,0.2), 0 0 40px rgba(99,102,241,0.15)' }}
                whileTap={{ scale: 0.97 }}
                aria-label="Book Free Strategy Call"
              >
                Book Free Strategy Call
                <ArrowRight size={16} strokeWidth={2.5} />
              </motion.button>

              <motion.button
                className="btn-hero-glass"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                aria-label="Watch Demo"
              >
                <Play size={15} strokeWidth={2.5} />
                Watch Demo
              </motion.button>
            </motion.div>

            {/* Trust Indicators */}
            <TrustIndicators />
          </div>

          {/* ── RIGHT COLUMN: Dashboard Visual ─────────── */}
          <motion.div
            variants={dashboardVariant}
            initial="hidden"
            animate="visible"
            className="relative flex items-center justify-center hero-dash-container"
          >
            <HeroDashboard prefersReduced={prefersReduced} />
          </motion.div>

        </div>
      </div>
    </section>
  )
}
