import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Twitter, Linkedin, Github, Mail } from 'lucide-react'
import { ease, viewportDefaults } from '@/styles/animations'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#cta' },
]

const serviceLinks = [
  'AI Automation', 'AI Voice Agents', 'AI Chat Systems', 'Web Development', 'App Development',
]

const socials = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Mail, href: '#', label: 'Email' },
]

export default function Footer() {
  return (
    <footer id="footer" className="relative overflow-hidden" style={{ background: '#0A0A0F' }} aria-label="Site footer">
      {/* Ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(ellipse, rgba(99,102,241,0.08) 0%, transparent 70%)', filter: 'blur(60px)' }} aria-hidden="true" />

      {/* Top gradient line */}
      <div className="h-px bg-gradient-to-r from-transparent via-brand-purple/30 to-transparent" />

      <div className="container-agenise relative z-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">

          {/* ── Brand Column ─── */}
          <div className="md:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportDefaults}
              transition={{ duration: 0.6, ease: ease.premium }}
            >
              {/* Logo */}
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-purple to-brand-blue flex items-center justify-center">
                  <span className="text-white font-display font-black text-sm">A</span>
                </div>
                <span className="font-display font-bold text-lg text-white tracking-tight">Agenise</span>
              </div>

              <p className="text-sm text-[rgba(255,255,255,0.5)] leading-relaxed mb-6 max-w-xs">
                We build intelligent AI agents, automation systems, and premium digital products that help businesses scale faster.
              </p>

              {/* Social Icons */}
              <div className="flex items-center gap-3">
                {socials.map((s, i) => (
                  <motion.a
                    key={i}
                    href={s.href}
                    aria-label={s.label}
                    className="w-9 h-9 rounded-lg bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.08)] flex items-center justify-center hover:border-brand-purple/30 hover:bg-brand-purple/10 transition-all duration-300"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <s.icon size={15} className="text-[rgba(255,255,255,0.5)]" strokeWidth={1.8} />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ── Navigation ─── */}
          <motion.div
            className="md:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportDefaults}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[rgba(255,255,255,0.3)] mb-4">Navigation</h4>
            <ul className="space-y-2.5">
              {navLinks.map((l, i) => (
                <li key={i}>
                  <a href={l.href} className="text-sm text-[rgba(255,255,255,0.5)] hover:text-white transition-colors duration-300">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ── Services ─── */}
          <motion.div
            className="md:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportDefaults}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[rgba(255,255,255,0.3)] mb-4">Services</h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((l, i) => (
                <li key={i}>
                  <a href="#services" className="text-sm text-[rgba(255,255,255,0.5)] hover:text-white transition-colors duration-300">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ── CTA Card ─── */}
          <motion.div
            className="md:col-span-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportDefaults}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="relative rounded-2xl p-6 overflow-hidden" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
              {/* Glow */}
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full pointer-events-none" style={{ background: 'radial-gradient(ellipse, rgba(99,102,241,0.15) 0%, transparent 70%)', filter: 'blur(30px)' }} />

              <h4 className="font-display font-bold text-base text-white mb-2 relative z-10">
                Let's Build Your AI System
              </h4>
              <p className="text-xs text-[rgba(255,255,255,0.45)] leading-relaxed mb-5 relative z-10">
                Schedule a free strategy call and discover how AI automation can transform your business.
              </p>

              <motion.a
                href="#cta"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-brand-purple to-brand-purple-dark border border-brand-purple/30 relative z-10"
                whileHover={{ y: -1, boxShadow: '0 0 30px rgba(99,102,241,0.3)' }}
                whileTap={{ scale: 0.97 }}
              >
                Get Started
                <ArrowRight size={14} strokeWidth={2.5} />
              </motion.a>
            </div>
          </motion.div>

        </div>

        {/* ── Bottom Bar ─── */}
        <div className="mt-14 pt-6 border-t border-[rgba(255,255,255,0.06)] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[rgba(255,255,255,0.3)]">
            © {new Date().getFullYear()} Agenise. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-[rgba(255,255,255,0.3)] hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-[rgba(255,255,255,0.3)] hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
