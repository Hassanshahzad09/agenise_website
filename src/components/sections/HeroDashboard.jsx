import React from 'react'
import { motion } from 'framer-motion'
import {
  BarChart3, MessageSquare, Bell, CheckCircle2,
  TrendingUp, Users, Zap, Bot, ArrowUpRight,
  Activity,
} from 'lucide-react'
import { ease } from '@/styles/animations'

/* ── Shared float animation ───────────────────────────────────────────────── */
const floatY = (delay = 0, duration = 6, distance = 12) => ({
  y: [0, -distance, 0],
  transition: { duration, repeat: Infinity, ease: 'easeInOut', delay },
})

/* ── Mini Line Chart SVG ──────────────────────────────────────────────────── */
function MiniChart({ className = '' }) {
  return (
    <svg viewBox="0 0 120 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="chartGrad" x1="0" y1="0" x2="120" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
        <linearGradient id="chartFill" x1="60" y1="0" x2="60" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366F1" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 32 L15 28 L30 30 L45 18 L60 22 L75 12 L90 16 L105 6 L120 10"
        stroke="url(#chartGrad)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="chart-line"
      />
      <path
        d="M0 32 L15 28 L30 30 L45 18 L60 22 L75 12 L90 16 L105 6 L120 10 L120 40 L0 40Z"
        fill="url(#chartFill)"
        opacity="0.6"
      />
    </svg>
  )
}

/* ── Analytics Panel (Main) ───────────────────────────────────────────────── */
function AnalyticsPanel({ prefersReduced }) {
  return (
    <motion.div
      className="dash-panel p-5 w-[280px]"
      animate={prefersReduced ? {} : floatY(0, 7, 10)}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand-purple to-brand-blue flex items-center justify-center">
            <BarChart3 size={14} className="text-white" />
          </div>
          <span className="text-xs font-semibold text-[#1e293b]">Automation Analytics</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="status-dot-live" />
          <span className="text-[10px] font-medium text-emerald-600">Live</span>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-[#f8fafc] rounded-lg p-2.5">
          <p className="float-label mb-1">Tasks Automated</p>
          <p className="text-lg font-bold text-[#0f172a] tracking-tight">12,847</p>
          <div className="flex items-center gap-1 mt-1">
            <TrendingUp size={10} className="text-emerald-500" />
            <span className="text-[10px] font-medium text-emerald-600">+24.5%</span>
          </div>
        </div>
        <div className="bg-[#f8fafc] rounded-lg p-2.5">
          <p className="float-label mb-1">Hours Saved</p>
          <p className="text-lg font-bold text-[#0f172a] tracking-tight">3,491</p>
          <div className="flex items-center gap-1 mt-1">
            <TrendingUp size={10} className="text-emerald-500" />
            <span className="text-[10px] font-medium text-emerald-600">+18.2%</span>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-[#f8fafc] rounded-lg p-3">
        <div className="flex items-center justify-between mb-2">
          <span className="float-label">Performance</span>
          <span className="text-[10px] font-medium text-brand-purple">This Week</span>
        </div>
        <MiniChart className="w-full h-10" />
      </div>
    </motion.div>
  )
}

/* ── Workflow Panel ───────────────────────────────────────────────────────── */
function WorkflowPanel({ prefersReduced }) {
  const steps = [
    { label: 'Lead Captured', status: 'done', color: '#22c55e' },
    { label: 'AI Qualification', status: 'done', color: '#22c55e' },
    { label: 'Auto-Response', status: 'active', color: '#6366F1' },
    { label: 'CRM Update', status: 'pending', color: '#cbd5e1' },
  ]

  return (
    <motion.div
      className="dash-panel p-4 w-[220px]"
      animate={prefersReduced ? {} : floatY(2, 8, 8)}
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-6 h-6 rounded-md bg-brand-purple/10 flex items-center justify-center">
          <Zap size={12} className="text-brand-purple" />
        </div>
        <span className="text-xs font-semibold text-[#1e293b]">Active Workflow</span>
      </div>

      <div className="space-y-2.5">
        {steps.map((step, i) => (
          <div key={i} className="flex items-center gap-2.5">
            <div className="relative flex flex-col items-center">
              <div
                className="w-3 h-3 rounded-full border-2 flex items-center justify-center"
                style={{
                  borderColor: step.color,
                  background: step.status === 'done' ? step.color : 'transparent',
                }}
              >
                {step.status === 'done' && (
                  <CheckCircle2 size={8} className="text-white" />
                )}
                {step.status === 'active' && (
                  <motion.div
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: step.color }}
                    animate={{ scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                )}
              </div>
              {i < steps.length - 1 && (
                <div className="w-px h-3 mt-0.5" style={{ background: steps[i + 1].color === '#cbd5e1' ? '#e2e8f0' : '#6366F1', opacity: 0.3 }} />
              )}
            </div>
            <span
              className="text-[11px] font-medium"
              style={{ color: step.status === 'pending' ? '#94a3b8' : '#334155' }}
            >
              {step.label}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

/* ── AI Chat Panel ────────────────────────────────────────────────────────── */
function AIChatPanel({ prefersReduced }) {
  return (
    <motion.div
      className="dash-panel p-4 w-[230px]"
      animate={prefersReduced ? {} : floatY(1, 6.5, 14)}
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-6 h-6 rounded-md bg-gradient-to-br from-brand-purple to-brand-blue flex items-center justify-center">
          <Bot size={12} className="text-white" />
        </div>
        <span className="text-xs font-semibold text-[#1e293b]">AI Agent</span>
        <div className="ml-auto flex items-center gap-1">
          <Activity size={10} className="text-emerald-500" />
          <span className="text-[9px] text-emerald-600 font-medium">Active</span>
        </div>
      </div>

      {/* Messages */}
      <div className="space-y-2 mb-3">
        <div className="bg-[#f1f5f9] rounded-lg rounded-tl-sm p-2.5">
          <p className="text-[10px] text-[#475569] leading-relaxed">
            Analyzed 847 new leads. Qualified 312 as high-priority and initiated outreach sequences.
          </p>
        </div>
        <div className="bg-gradient-to-r from-brand-purple/10 to-brand-blue/10 rounded-lg rounded-tr-sm p-2.5 ml-4">
          <p className="text-[10px] text-[#4338ca] leading-relaxed">
            Processing CRM enrichment for top 50 leads...
          </p>
        </div>
      </div>

      {/* Typing indicator */}
      <div className="flex items-center gap-1 px-2">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-brand-purple/40"
            animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
        <span className="text-[9px] text-[#94a3b8] ml-1">AI is working...</span>
      </div>
    </motion.div>
  )
}

/* ── Notification Popup ───────────────────────────────────────────────────── */
function NotificationPopup({ prefersReduced }) {
  return (
    <motion.div
      className="dash-panel-sm px-3 py-2.5 flex items-center gap-2.5 w-[200px]"
      animate={prefersReduced ? {} : floatY(3, 5.5, 6)}
    >
      <div className="w-7 h-7 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
        <Bell size={12} className="text-emerald-600" />
      </div>
      <div>
        <p className="text-[10px] font-semibold text-[#1e293b]">Automation Complete</p>
        <p className="text-[9px] text-[#94a3b8]">47 emails sent • 12s ago</p>
      </div>
    </motion.div>
  )
}

/* ── CRM Contact Card ─────────────────────────────────────────────────────── */
function ContactCard({ prefersReduced }) {
  return (
    <motion.div
      className="dash-panel-sm px-3 py-2.5 flex items-center gap-2.5 w-[190px]"
      animate={prefersReduced ? {} : floatY(4, 7, 9)}
    >
      <div className="w-7 h-7 rounded-full bg-brand-purple/10 flex items-center justify-center flex-shrink-0">
        <Users size={12} className="text-brand-purple" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[10px] font-semibold text-[#1e293b] truncate">New Lead Scored</p>
        <div className="flex items-center gap-1 mt-0.5">
          <ArrowUpRight size={9} className="text-brand-purple" />
          <span className="text-[9px] font-medium text-brand-purple">Score: 94/100</span>
        </div>
      </div>
    </motion.div>
  )
}

/* ── Stat Mini Card ───────────────────────────────────────────────────────── */
function StatMini({ prefersReduced }) {
  return (
    <motion.div
      className="dash-panel-sm px-3 py-2.5 w-[140px]"
      animate={prefersReduced ? {} : floatY(1.5, 6, 7)}
    >
      <p className="float-label mb-1">Efficiency</p>
      <div className="flex items-end gap-1">
        <span className="text-base font-bold text-[#0f172a] tracking-tight">97.3%</span>
        <TrendingUp size={11} className="text-emerald-500 mb-0.5" />
      </div>
      <div className="mt-1.5 w-full h-1 bg-[#e2e8f0] rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-brand-purple to-brand-blue"
          initial={{ width: 0 }}
          animate={{ width: '97%' }}
          transition={{ duration: 1.5, delay: 1, ease: ease.smooth }}
        />
      </div>
    </motion.div>
  )
}

/* ── Main Dashboard Composition ───────────────────────────────────────────── */
export default function HeroDashboard({ prefersReduced = false }) {
  return (
    <div className="relative w-full min-h-[400px] lg:min-h-[600px] flex flex-col items-center lg:block pb-8 lg:pb-0" aria-hidden="true">
      {/* ── Ambient glow behind dashboard ─── */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] lg:w-[500px] lg:h-[500px] rounded-full pointer-events-none hidden lg:block"
        style={{
          background: 'radial-gradient(ellipse, rgba(99,102,241,0.10) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      {/* ── Main Analytics ─── */}
      <div className="relative lg:absolute lg:top-[5%] lg:left-[10%] z-10 w-[280px] lg:w-auto">
        <AnalyticsPanel prefersReduced={prefersReduced} />
      </div>

      {/* ── AI Chat ─── */}
      <div className="relative lg:absolute lg:bottom-[10%] lg:left-[5%] z-20 mt-[-30px] lg:mt-0 ml-[40px] lg:ml-0 w-[250px] lg:w-auto">
        <AIChatPanel prefersReduced={prefersReduced} />
      </div>

      {/* ── Stat Mini ─── */}
      <div className="relative lg:absolute lg:top-[48%] lg:left-[55%] z-30 mt-[-40px] lg:mt-0 ml-[-60px] lg:ml-0 w-[140px] lg:w-auto">
        <StatMini prefersReduced={prefersReduced} />
      </div>

      {/* ── Workflow ─── */}
      <div className="relative lg:absolute lg:top-[2%] lg:right-[-5%] hidden md:block">
        <WorkflowPanel prefersReduced={prefersReduced} />
      </div>

      {/* ── Notification ─── */}
      <div className="relative lg:absolute lg:top-[55%] lg:right-[0%] hidden lg:block">
        <NotificationPopup prefersReduced={prefersReduced} />
      </div>

      {/* ── Contact Card ─── */}
      <div className="relative lg:absolute lg:bottom-[5%] lg:right-[10%] hidden md:block">
        <ContactCard prefersReduced={prefersReduced} />
      </div>
    </div>
  )
}
