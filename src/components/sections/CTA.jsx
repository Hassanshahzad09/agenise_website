import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { ease, viewportDefaults } from '@/styles/animations'

export default function CTA() {
  return (
    <section id="cta" className="section relative overflow-hidden" style={{ background: '#FFFFFF' }} aria-label="Call to action">
      {/* Massive radial gradient */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(ellipse, rgba(99,102,241,0.10) 0%, rgba(56,189,248,0.05) 40%, transparent 70%)', filter: 'blur(60px)' }}
          animate={{ scale: [1, 1.05, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-[30%] left-[20%] w-[300px] h-[300px] rounded-full"
          style={{ background: 'radial-gradient(ellipse, rgba(99,102,241,0.08) 0%, transparent 70%)', filter: 'blur(40px)' }}
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-[20%] right-[15%] w-[250px] h-[250px] rounded-full"
          style={{ background: 'radial-gradient(ellipse, rgba(56,189,248,0.06) 0%, transparent 70%)', filter: 'blur(40px)' }}
          animate={{ x: [0, -20, 0], y: [0, 15, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        />
        <div className="absolute inset-0 hero-grid-bg opacity-20" />
      </div>

      <div className="container-agenise relative z-10 text-center">
        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportDefaults}
          transition={{ duration: 0.8, ease: ease.premium }}
        >
          {/* Badge */}
          <motion.span
            className="hero-badge hero-badge-shimmer mb-8 inline-flex text-xs"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportDefaults}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Sparkles size={13} className="text-brand-purple" />
            Start Today
          </motion.span>

          {/* Headline */}
          <h2 className="text-clamp-section font-display font-black text-[#0f172a] mb-6 leading-[1.08]">
            Ready To Automate{' '}
            <span className="text-gradient-dark">Your Business?</span>
          </h2>

          {/* Subheading */}
          <p className="text-base md:text-lg text-[#64748b] leading-relaxed max-w-xl mx-auto mb-10">
            Let Agenise build intelligent AI systems that save time, reduce workload, and accelerate growth.
          </p>

          {/* CTA Button */}
          <motion.button
            className="btn-hero-dark text-base px-8 py-4 rounded-xl"
            whileHover={{ y: -3, boxShadow: '0 12px 40px rgba(0,0,0,0.2), 0 0 60px rgba(99,102,241,0.2)' }}
            whileTap={{ scale: 0.97 }}
            aria-label="Book Your Free AI Strategy Call"
          >
            Book Your Free AI Strategy Call
            <ArrowRight size={18} strokeWidth={2.5} />
          </motion.button>

          {/* Sub-text */}
          <p className="mt-6 text-xs text-[#94a3b8]">No commitment required · Free strategy session · Results in weeks</p>
        </motion.div>
      </div>
    </section>
  )
}
