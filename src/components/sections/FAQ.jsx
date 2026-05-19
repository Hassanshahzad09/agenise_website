import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { ease, viewportDefaults } from '@/styles/animations'

const faqs = [
  {
    q: 'What businesses benefit from AI automation?',
    a: 'Any business with repetitive workflows, customer communication, lead management, or data processing can benefit. We work with startups, agencies, e-commerce brands, SaaS companies, and service-based businesses across all industries.',
  },
  {
    q: 'How long does implementation take?',
    a: 'Most automation systems are designed and deployed within 2–4 weeks. Complex enterprise solutions may take 6–8 weeks. We prioritize speed without sacrificing quality or reliability.',
  },
  {
    q: 'Can AI agents replace support teams?',
    a: 'AI agents handle 70–90% of routine inquiries instantly, freeing your team to focus on complex, high-value interactions. Think of it as augmenting your team, not replacing them.',
  },
  {
    q: 'Do you build websites and apps too?',
    a: 'Yes. We build premium, conversion-focused websites and modern applications alongside our AI systems. Everything is designed to work together as one intelligent ecosystem.',
  },
  {
    q: 'Do you provide long-term support?',
    a: 'Absolutely. Every project includes post-launch optimization and support. We also offer ongoing retainers for businesses that want continuous AI improvement and new automation development.',
  },
  {
    q: 'Can AI integrate with our current tools?',
    a: 'Yes. We integrate with CRMs (HubSpot, Salesforce), communication tools (Slack, email), scheduling platforms, payment systems, and virtually any API-based tool your business uses.',
  },
]

function FAQItem({ faq, index, isOpen, onToggle }) {
  return (
    <motion.div
      className="faq-item group"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportDefaults}
      transition={{ duration: 0.5, ease: ease.premium, delay: index * 0.08 }}
    >
      <button
        className="w-full flex items-center justify-between text-left py-5 px-6 md:px-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:ring-offset-2 rounded-xl"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${index}`}
        id={`faq-question-${index}`}
      >
        <span className="font-display font-semibold text-[15px] md:text-base text-[#0f172a] pr-4 group-hover:text-brand-purple transition-colors duration-300">
          {faq.q}
        </span>
        <motion.div
          className="flex-shrink-0 w-8 h-8 rounded-lg bg-brand-purple/8 border border-brand-purple/12 flex items-center justify-center group-hover:border-brand-purple/25 transition-colors duration-300"
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: ease.premium }}
        >
          {isOpen
            ? <Minus size={14} className="text-brand-purple" strokeWidth={2.5} />
            : <Plus size={14} className="text-brand-purple" strokeWidth={2.5} />
          }
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`faq-answer-${index}`}
            role="region"
            aria-labelledby={`faq-question-${index}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: ease.premium }}
            className="overflow-hidden"
          >
            <p className="px-6 md:px-8 pb-5 text-sm text-[#64748b] leading-relaxed max-w-2xl">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="section relative overflow-hidden" style={{ background: '#FAFBFF' }} aria-label="Frequently asked questions">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(ellipse, rgba(56,189,248,0.04) 0%, transparent 70%)', filter: 'blur(50px)' }} aria-hidden="true" />

      <div className="container-agenise relative z-10 max-w-3xl">
        {/* Header */}
        <motion.div
          className="text-center mb-14 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportDefaults}
          transition={{ duration: 0.8, ease: ease.premium }}
        >
          <span className="hero-badge hero-badge-shimmer mb-6 inline-flex text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-purple" />
            FAQ
          </span>
          <h2 className="text-clamp-section font-display font-black text-[#0f172a] mb-5">
            Frequently Asked{' '}
            <span className="text-gradient-dark">Questions</span>
          </h2>
          <p className="text-base md:text-lg text-[#64748b] leading-relaxed">
            Everything you need to know about working with Agenise.
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
