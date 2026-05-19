import React from 'react'
import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { ease, staggerContainer, staggerItem, viewportDefaults } from '@/styles/animations'

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'COO, TechVault',
    text: 'Agenise automated our entire lead qualification pipeline. We save 40+ hours per week and our conversion rate jumped 3x. The ROI was visible within the first month.',
    stars: 5,
  },
  {
    name: 'Marcus Rodriguez',
    role: 'Founder, ScaleOps',
    text: 'Their AI voice agents handle 80% of our inbound calls now. Customer satisfaction actually went up. The team delivered a system that feels genuinely intelligent.',
    stars: 5,
  },
  {
    name: 'Emily Nakamura',
    role: 'Head of Ops, CloudBridge',
    text: "We replaced 6 manual processes with one AI workflow. Agenise didn't just automate — they redesigned how we think about operations. Absolutely premium execution.",
    stars: 5,
  },
]

function TestimonialCard({ t, index }) {
  return (
    <motion.div
      variants={staggerItem}
      className="bento-card group relative rounded-2xl p-7 md:p-8 flex flex-col"
      whileHover={{ scale: 1.02, y: -4 }}
      transition={{ duration: 0.3, ease: ease.premium }}
    >
      <div className="bento-spotlight" />

      {/* Quote icon */}
      <div className="w-9 h-9 rounded-xl bg-brand-purple/8 border border-brand-purple/12 flex items-center justify-center mb-5">
        <Quote size={16} className="text-brand-purple" strokeWidth={2} />
      </div>

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: t.stars }).map((_, i) => (
          <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
        ))}
      </div>

      {/* Text */}
      <p className="text-sm text-[#475569] leading-relaxed flex-1 mb-6">"{t.text}"</p>

      {/* Author */}
      <div className="flex items-center gap-3 pt-5 border-t border-[#e2e8f0]">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-purple/20 to-brand-blue/20 flex items-center justify-center">
          <span className="text-sm font-bold text-brand-purple">{t.name[0]}</span>
        </div>
        <div>
          <p className="text-sm font-semibold text-[#0f172a]">{t.name}</p>
          <p className="text-xs text-[#94a3b8]">{t.role}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="section relative overflow-hidden" style={{ background: '#FFFFFF' }} aria-label="Testimonials">
      <div className="container-agenise relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16 md:mb-20 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportDefaults}
          transition={{ duration: 0.8, ease: ease.premium }}
        >
          <span className="hero-badge hero-badge-shimmer mb-6 inline-flex text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-purple" />
            Testimonials
          </span>
          <h2 className="text-clamp-section font-display font-black text-[#0f172a] mb-5">
            Trusted by{' '}
            <span className="text-gradient-dark">Growing Companies</span>
          </h2>
          <p className="text-base md:text-lg text-[#64748b] leading-relaxed">
            Real results from businesses that chose intelligent automation.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportDefaults}
        >
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} t={t} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
