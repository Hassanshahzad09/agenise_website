import React from 'react'
import { motion } from 'framer-motion'
import { ease } from '@/styles/animations'
import { useReducedMotion } from '@/hooks'

const marqueeItems = [
  'AI Automation', 'AI Voice Agents', 'CRM Automation', 'AI Chat Systems',
  'Workflow Automation', 'Smart Integrations', 'Business AI Systems',
  'AI Operations', 'Web Development', 'App Development',
]

function MarqueePill({ label }) {
  return (
    <div className="marquee-pill group">
      <span className="marquee-dot" />
      <span className="text-[0.8125rem] font-medium text-[#475569] group-hover:text-brand-purple transition-colors duration-300">
        {label}
      </span>
    </div>
  )
}

export default function LogoMarquee() {
  const prefersReduced = useReducedMotion()

  const items = [...marqueeItems, ...marqueeItems]

  return (
    <section id="marquee" className="relative py-16 md:py-20 overflow-hidden" style={{ background: '#FAFBFF' }} aria-label="Capabilities marquee">
      {/* Subtle glow behind */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(ellipse, rgba(99,102,241,0.06) 0%, transparent 70%)', filter: 'blur(40px)' }} aria-hidden="true" />

      {/* Top fade */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-white to-transparent z-10 pointer-events-none" />
      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent z-10 pointer-events-none" />

      {/* Row 1 */}
      <div className="marquee-track mb-4">
        <motion.div
          className="marquee-row"
          animate={prefersReduced ? {} : { x: ['0%', '-50%'] }}
          transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
        >
          {items.map((item, i) => (
            <MarqueePill key={`r1-${i}`} label={item} />
          ))}
        </motion.div>
      </div>

      {/* Row 2 (reverse) */}
      <div className="marquee-track">
        <motion.div
          className="marquee-row"
          animate={prefersReduced ? {} : { x: ['-50%', '0%'] }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        >
          {items.map((item, i) => (
            <MarqueePill key={`r2-${i}`} label={item} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
