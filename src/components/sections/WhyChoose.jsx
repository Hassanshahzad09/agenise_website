import React from 'react'
import { motion } from 'framer-motion'
import { Building2, Brain, Gem } from 'lucide-react'
import { ease, staggerContainer, staggerItem, viewportDefaults } from '@/styles/animations'

const features = [
  {
    icon: Building2,
    title: 'Built For Real Businesses',
    desc: 'Automation systems designed to solve real operational problems — not theoretical demos. Every solution maps to measurable business outcomes.',
  },
  {
    icon: Brain,
    title: 'AI + Human Strategy',
    desc: 'Intelligent systems combined with strategic business thinking. We pair cutting-edge AI with deep operational understanding.',
  },
  {
    icon: Gem,
    title: 'Premium Execution',
    desc: 'High-performance systems with modern scalable architecture. Built with the same quality standards as top-tier startups.',
  },
]

export default function WhyChoose() {
  return (
    <section id="why-choose" className="section relative overflow-hidden" style={{ background: '#FAFBFF' }} aria-label="Why choose Agenise">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(ellipse, rgba(56,189,248,0.05) 0%, transparent 70%)', filter: 'blur(50px)' }} aria-hidden="true" />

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
            Why Agenise
          </span>
          <h2 className="text-clamp-section font-display font-black text-[#0f172a] mb-5">
            The Agenise{' '}
            <span className="text-gradient-dark">Advantage</span>
          </h2>
          <p className="text-base md:text-lg text-[#64748b] leading-relaxed">
            We don't just build automations — we engineer competitive advantages.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportDefaults}
        >
          {features.map((f, i) => (
            <motion.div
              key={i}
              variants={staggerItem}
              className="bento-card group relative rounded-2xl p-8 text-center"
              whileHover={{ scale: 1.03, y: -6 }}
              transition={{ duration: 0.3, ease: ease.premium }}
            >
              <div className="bento-spotlight" />

              {/* Icon */}
              <motion.div
                className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-purple/10 to-brand-blue/10 border border-brand-purple/12 flex items-center justify-center mx-auto mb-6 group-hover:border-brand-purple/30 transition-colors duration-300"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}
              >
                <f.icon size={24} className="text-brand-purple" strokeWidth={1.5} />
              </motion.div>

              <h3 className="font-display font-bold text-xl text-[#0f172a] mb-3">{f.title}</h3>
              <p className="text-sm text-[#64748b] leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
