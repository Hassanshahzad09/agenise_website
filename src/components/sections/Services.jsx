import React from 'react'
import { motion } from 'framer-motion'
import { Bot, Phone, MessageSquare, Globe, Smartphone, GitBranch } from 'lucide-react'
import { ease, staggerContainer, staggerItem, viewportDefaults } from '@/styles/animations'
import { useReducedMotion } from '@/hooks'

const services = [
  {
    icon: Bot,
    title: 'AI Automation Systems',
    desc: 'Automate repetitive business workflows using intelligent AI systems that learn and adapt.',
    span: 'md:col-span-2 md:row-span-1',
    visual: 'workflow',
  },
  {
    icon: Phone,
    title: 'AI Voice Agents',
    desc: 'AI voice assistants that handle calls and customer interactions 24/7.',
    span: 'md:col-span-1 md:row-span-2',
    visual: 'waveform',
  },
  {
    icon: MessageSquare,
    title: 'AI Chat Systems',
    desc: 'Smart AI chat systems for instant customer communication and lead qualification.',
    span: 'md:col-span-1 md:row-span-1',
    visual: 'chat',
  },
  {
    icon: Globe,
    title: 'Website Development',
    desc: 'Premium conversion-focused websites built for modern brands and startups.',
    span: 'md:col-span-1 md:row-span-1',
    visual: 'browser',
  },
  {
    icon: Smartphone,
    title: 'App Development',
    desc: 'Modern applications designed for scalability, performance, and user delight.',
    span: 'md:col-span-1 md:row-span-1',
    visual: 'mobile',
  },
  {
    icon: GitBranch,
    title: 'Workflow Optimization',
    desc: 'Connect your operations into one intelligent automation ecosystem.',
    span: 'md:col-span-1 md:row-span-1',
    visual: 'network',
  },
]

/* ── Mini Visuals ──────────────────────────────────────────────────────────── */

function WorkflowVisual() {
  return (
    <div className="flex items-center gap-2 mt-4">
      {[0, 1, 2, 3].map(i => (
        <React.Fragment key={i}>
          <motion.div
            className="w-8 h-8 rounded-lg border border-brand-purple/20 bg-brand-purple/5 flex items-center justify-center"
            animate={{ scale: [1, 1.1, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
          >
            <div className="w-2 h-2 rounded-full bg-brand-purple/60" />
          </motion.div>
          {i < 3 && (
            <motion.div
              className="w-6 h-px bg-gradient-to-r from-brand-purple/40 to-brand-blue/40"
              animate={{ opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  )
}

function WaveformVisual() {
  return (
    <div className="flex items-end gap-[3px] mt-4 h-10">
      {[4, 8, 12, 20, 16, 24, 12, 18, 8, 14, 22, 10, 16, 6, 12].map((h, i) => (
        <motion.div
          key={i}
          className="w-[3px] rounded-full bg-gradient-to-t from-brand-purple/60 to-brand-blue/40"
          animate={{ height: [`${h}px`, `${h * 1.5}px`, `${h}px`] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.08, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}

function ChatVisual() {
  return (
    <div className="mt-4 space-y-2">
      <div className="bg-[#f1f5f9] rounded-lg rounded-tl-sm px-3 py-2 max-w-[75%]">
        <p className="text-[9px] text-[#475569]">How can I help you today?</p>
      </div>
      <div className="bg-brand-purple/10 rounded-lg rounded-tr-sm px-3 py-2 max-w-[70%] ml-auto">
        <p className="text-[9px] text-brand-purple">I need a quote for automation</p>
      </div>
      <div className="flex items-center gap-1">
        {[0, 1, 2].map(i => (
          <motion.div key={i} className="w-1 h-1 rounded-full bg-brand-purple/40"
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.12 }}
          />
        ))}
      </div>
    </div>
  )
}

function BrowserVisual() {
  return (
    <div className="mt-4 border border-[#e2e8f0] rounded-lg overflow-hidden">
      <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#f8fafc] border-b border-[#e2e8f0]">
        <div className="w-2 h-2 rounded-full bg-[#fca5a5]" />
        <div className="w-2 h-2 rounded-full bg-[#fde68a]" />
        <div className="w-2 h-2 rounded-full bg-[#86efac]" />
        <div className="flex-1 h-3 bg-[#e2e8f0] rounded-full ml-2 max-w-[100px]" />
      </div>
      <div className="p-3 space-y-2">
        <div className="h-2 bg-[#e2e8f0] rounded-full w-3/4" />
        <div className="h-2 bg-[#e2e8f0] rounded-full w-1/2" />
        <div className="h-6 bg-gradient-to-r from-brand-purple/10 to-brand-blue/10 rounded mt-2" />
      </div>
    </div>
  )
}

function MobileVisual() {
  return (
    <div className="mt-4 w-16 mx-auto border-2 border-[#e2e8f0] rounded-xl overflow-hidden">
      <div className="w-8 h-1 bg-[#e2e8f0] rounded-full mx-auto mt-1" />
      <div className="p-1.5 space-y-1.5 mt-1">
        <div className="h-8 bg-gradient-to-br from-brand-purple/10 to-brand-blue/10 rounded" />
        <div className="h-1.5 bg-[#e2e8f0] rounded-full w-3/4" />
        <div className="h-1.5 bg-[#e2e8f0] rounded-full w-1/2" />
      </div>
    </div>
  )
}

function NetworkVisual() {
  return (
    <div className="mt-4 relative h-12">
      <svg viewBox="0 0 120 50" fill="none" className="w-full h-full" aria-hidden="true">
        <motion.line x1="20" y1="25" x2="60" y2="10" stroke="#6366F1" strokeWidth="1" strokeOpacity="0.3"
          animate={{ strokeOpacity: [0.2, 0.6, 0.2] }} transition={{ duration: 2, repeat: Infinity }} />
        <motion.line x1="20" y1="25" x2="60" y2="40" stroke="#38BDF8" strokeWidth="1" strokeOpacity="0.3"
          animate={{ strokeOpacity: [0.2, 0.6, 0.2] }} transition={{ duration: 2, repeat: Infinity, delay: 0.5 }} />
        <motion.line x1="60" y1="10" x2="100" y2="25" stroke="#6366F1" strokeWidth="1" strokeOpacity="0.3"
          animate={{ strokeOpacity: [0.2, 0.6, 0.2] }} transition={{ duration: 2, repeat: Infinity, delay: 1 }} />
        <motion.line x1="60" y1="40" x2="100" y2="25" stroke="#38BDF8" strokeWidth="1" strokeOpacity="0.3"
          animate={{ strokeOpacity: [0.2, 0.6, 0.2] }} transition={{ duration: 2, repeat: Infinity, delay: 0.7 }} />
        {[[20,25],[60,10],[60,40],[100,25]].map(([cx,cy], i) => (
          <motion.circle key={i} cx={cx} cy={cy} r="4" fill="#6366F1" fillOpacity="0.15" stroke="#6366F1" strokeWidth="1" strokeOpacity="0.4"
            animate={{ r: [4, 5, 4] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }} />
        ))}
      </svg>
    </div>
  )
}

const visualMap = {
  workflow: WorkflowVisual,
  waveform: WaveformVisual,
  chat: ChatVisual,
  browser: BrowserVisual,
  mobile: MobileVisual,
  network: NetworkVisual,
}

/* ── Bento Card ───────────────────────────────────────────────────────────── */

function BentoCard({ service, index }) {
  const Visual = visualMap[service.visual]
  return (
    <motion.div
      variants={staggerItem}
      className={`bento-card group relative overflow-hidden rounded-2xl p-6 md:p-8 ${service.span}`}
      whileHover={{ scale: 1.02, y: -4 }}
      transition={{ duration: 0.3, ease: ease.premium }}
    >
      {/* Hover spotlight */}
      <div className="bento-spotlight" />

      {/* Icon */}
      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-purple/10 to-brand-blue/10 border border-brand-purple/15 flex items-center justify-center mb-4 group-hover:border-brand-purple/30 transition-colors duration-300">
        <service.icon size={20} className="text-brand-purple" strokeWidth={1.8} />
      </div>

      {/* Text */}
      <h3 className="font-display font-bold text-lg text-[#0f172a] mb-2">{service.title}</h3>
      <p className="text-sm text-[#64748b] leading-relaxed">{service.desc}</p>

      {/* Visual */}
      {Visual && <Visual />}
    </motion.div>
  )
}

/* ── Main Section ─────────────────────────────────────────────────────────── */

export default function Services() {
  return (
    <section id="services" className="section relative overflow-hidden" style={{ background: '#FFFFFF' }} aria-label="Services">
      <div className="container-agenise">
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
            Our Services
          </span>
          <h2 className="text-clamp-section font-display font-black text-[#0f172a] mb-5">
            AI Systems Built For{' '}
            <span className="text-gradient-dark">Modern Businesses</span>
          </h2>
          <p className="text-base md:text-lg text-[#64748b] leading-relaxed">
            We build intelligent automation systems that reduce manual work and accelerate growth.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5"
          variants={staggerContainer(0.1, 0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportDefaults}
        >
          {services.map((s, i) => (
            <BentoCard key={i} service={s} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
