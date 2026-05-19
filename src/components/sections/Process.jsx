import React from 'react'
import { motion } from 'framer-motion'
import { Search, Layers, Rocket } from 'lucide-react'
import { ease, viewportDefaults } from '@/styles/animations'

const steps = [
  {
    num: '01',
    icon: Search,
    title: 'Business Analysis',
    desc: 'We review your workflows, identify bottlenecks, and map every automation opportunity across your operations.',
    details: ['Workflow review', 'Bottleneck identification', 'Automation opportunities'],
  },
  {
    num: '02',
    icon: Layers,
    title: 'AI Architecture',
    desc: 'We design your AI strategy, plan intelligent workflows, and architect the system for maximum impact.',
    details: ['AI strategy', 'Workflow planning', 'System design'],
  },
  {
    num: '03',
    icon: Rocket,
    title: 'Automation Deployment',
    desc: 'We implement, integrate, and optimize your AI systems for production-grade performance.',
    details: ['Implementation', 'Integrations', 'Optimization'],
  },
]

function StepCard({ step, index, total }) {
  return (
    <motion.div
      className="relative flex flex-col items-center text-center"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportDefaults}
      transition={{ duration: 0.7, ease: ease.premium, delay: index * 0.2 }}
    >
      {/* Connector line (not on last) */}
      {index < total - 1 && (
        <div className="hidden md:block absolute top-10 left-[60%] w-[calc(100%-20%)] h-px z-0">
          <motion.div
            className="h-full bg-gradient-to-r from-brand-purple/30 to-brand-blue/20 rounded-full"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={viewportDefaults}
            transition={{ duration: 1, delay: 0.5 + index * 0.3, ease: ease.smooth }}
            style={{ transformOrigin: 'left' }}
          />
        </div>
      )}

      {/* Numbered circle */}
      <motion.div
        className="relative z-10 w-20 h-20 rounded-2xl border border-brand-purple/15 bg-white flex items-center justify-center mb-6 shadow-sm"
        whileHover={{ scale: 1.08, borderColor: 'rgba(99,102,241,0.35)' }}
        transition={{ duration: 0.3 }}
      >
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-brand-purple/5 to-brand-blue/5" />
        <step.icon size={28} className="text-brand-purple relative z-10" strokeWidth={1.5} />

        {/* Pulse ring */}
        <motion.div
          className="absolute inset-0 rounded-2xl border border-brand-purple/20"
          animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
        />
      </motion.div>

      {/* Step number */}
      <span className="text-xs font-semibold text-brand-purple tracking-widest uppercase mb-2">Step {step.num}</span>

      {/* Title */}
      <h3 className="font-display font-bold text-xl text-[#0f172a] mb-3">{step.title}</h3>

      {/* Description */}
      <p className="text-sm text-[#64748b] leading-relaxed max-w-xs mb-4">{step.desc}</p>

      {/* Detail tags */}
      <div className="flex flex-wrap justify-center gap-2">
        {step.details.map((d, i) => (
          <span key={i} className="text-[10px] font-medium text-[#6366F1] bg-brand-purple/5 border border-brand-purple/10 rounded-full px-2.5 py-1">
            {d}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Process() {
  return (
    <section id="process" className="section relative overflow-hidden" style={{ background: '#FAFBFF' }} aria-label="Our process">
      {/* Ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(ellipse, rgba(99,102,241,0.05) 0%, transparent 70%)', filter: 'blur(60px)' }} aria-hidden="true" />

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
            Our Process
          </span>
          <h2 className="text-clamp-section font-display font-black text-[#0f172a] mb-5">
            How Agenise Builds Your{' '}
            <span className="text-gradient-dark">AI Systems</span>
          </h2>
          <p className="text-base md:text-lg text-[#64748b] leading-relaxed">
            A structured process designed to automate operations with precision and scalability.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {steps.map((step, i) => (
            <StepCard key={i} step={step} index={i} total={steps.length} />
          ))}
        </div>
      </div>
    </section>
  )
}
