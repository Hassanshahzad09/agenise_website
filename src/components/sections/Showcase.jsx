import React from 'react'
import { motion } from 'framer-motion'
import { Mail, Bot, Database, CalendarCheck, ArrowRight, CheckCircle2 } from 'lucide-react'
import { ease, viewportDefaults } from '@/styles/animations'

const flowSteps = [
  { icon: Mail, label: 'Lead Arrives', desc: 'New inquiry captured', color: '#6366F1' },
  { icon: Bot, label: 'AI Replies', desc: 'Instant qualification', color: '#8B5CF6' },
  { icon: Database, label: 'CRM Updates', desc: 'Auto data enrichment', color: '#38BDF8' },
  { icon: CalendarCheck, label: 'Meeting Scheduled', desc: 'Calendar booked', color: '#22C55E' },
]

function FlowNode({ step, index, total }) {
  return (
    <motion.div
      className="flex flex-col items-center text-center relative"
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={viewportDefaults}
      transition={{ duration: 0.6, ease: ease.premium, delay: index * 0.15 }}
    >
      {/* Connector arrow */}
      {index < total - 1 && (
        <div className="hidden md:flex absolute top-8 left-[65%] w-[calc(100%-30%)] items-center z-0">
          <motion.div
            className="flex-1 h-px"
            style={{ background: `linear-gradient(90deg, ${step.color}40, ${flowSteps[index + 1].color}30)` }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={viewportDefaults}
            transition={{ duration: 0.8, delay: 0.5 + index * 0.2 }}
            transformOrigin="left"
          />
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.5 }}
            viewport={viewportDefaults}
            transition={{ delay: 0.8 + index * 0.2 }}
          >
            <ArrowRight size={14} style={{ color: flowSteps[index + 1].color }} />
          </motion.div>
        </div>
      )}

      {/* Node */}
      <motion.div
        className="relative z-10 w-16 h-16 rounded-2xl bg-white border flex items-center justify-center mb-4 shadow-sm"
        style={{ borderColor: `${step.color}25` }}
        whileHover={{ scale: 1.1, boxShadow: `0 0 30px ${step.color}20` }}
        transition={{ duration: 0.3 }}
      >
        <div className="absolute inset-0 rounded-2xl" style={{ background: `linear-gradient(135deg, ${step.color}08, ${step.color}03)` }} />
        <step.icon size={24} style={{ color: step.color }} strokeWidth={1.5} className="relative z-10" />
        <motion.div
          className="absolute inset-0 rounded-2xl border"
          style={{ borderColor: `${step.color}15` }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: index * 0.4 }}
        />
      </motion.div>

      <h4 className="font-display font-bold text-sm text-[#0f172a] mb-1">{step.label}</h4>
      <p className="text-xs text-[#94a3b8]">{step.desc}</p>
    </motion.div>
  )
}

/* ── Live Status Cards ─────────────────────────────────────────────────────── */

function StatusCards() {
  const cards = [
    { label: 'Response Time', value: '< 2s', trend: '96% faster' },
    { label: 'Lead Conversion', value: '340%', trend: 'increase' },
    { label: 'Tasks Automated', value: '12.8K', trend: 'this month' },
  ]

  return (
    <motion.div
      className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-14 max-w-2xl mx-auto"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportDefaults}
      transition={{ duration: 0.6, delay: 0.8 }}
    >
      {cards.map((c, i) => (
        <div key={i} className="glass-light-subtle rounded-xl p-4 text-center">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#94a3b8] mb-1">{c.label}</p>
          <p className="text-2xl font-display font-black text-[#0f172a] tracking-tight">{c.value}</p>
          <div className="flex items-center justify-center gap-1 mt-1">
            <CheckCircle2 size={10} className="text-emerald-500" />
            <span className="text-[10px] text-emerald-600 font-medium">{c.trend}</span>
          </div>
        </div>
      ))}
    </motion.div>
  )
}

export default function Showcase() {
  return (
    <section id="showcase" className="section relative overflow-hidden" style={{ background: '#FFFFFF' }} aria-label="Automation showcase">
      <div className="absolute inset-0 hero-grid-bg opacity-30 pointer-events-none" aria-hidden="true" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(ellipse, rgba(99,102,241,0.05) 0%, transparent 70%)', filter: 'blur(50px)' }} aria-hidden="true" />

      <div className="container-agenise relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportDefaults}
          transition={{ duration: 0.8, ease: ease.premium }}
        >
          <span className="hero-badge hero-badge-shimmer mb-6 inline-flex text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
            Live Automation
          </span>
          <h2 className="text-clamp-section font-display font-black text-[#0f172a] mb-5">
            See AI Automation{' '}
            <span className="text-gradient-dark">In Action</span>
          </h2>
          <p className="text-base md:text-lg text-[#64748b] leading-relaxed">
            Watch how a single lead triggers an entire automated workflow — from capture to conversion.
          </p>
        </motion.div>

        {/* Flow */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6 max-w-3xl mx-auto">
          {flowSteps.map((step, i) => (
            <FlowNode key={i} step={step} index={i} total={flowSteps.length} />
          ))}
        </div>

        {/* Stats */}
        <StatusCards />
      </div>
    </section>
  )
}
