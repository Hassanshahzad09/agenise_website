import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Search, Menu, X, ChevronDown, 
  Bot, GitBranch, Settings, Database, 
  Phone, MessageSquare, Briefcase, Globe,
  Smartphone, Code, Users, Building, 
  Store, Building2, MapPin, Target,
  FileText, PlayCircle, PhoneCall,
  BookOpen, Lightbulb, FileBox, Book
} from 'lucide-react'
import { ease, viewportDefaults } from '@/styles/animations'
import '@/styles/navbar.css'

const navData = {
  Services: [
    {
      title: 'AI Automation',
      items: [
        { icon: Bot, label: 'AI Agents', desc: 'Intelligent autonomous systems' },
        { icon: GitBranch, label: 'Workflow Systems', desc: 'End-to-end process automation' },
        { icon: Database, label: 'CRM Automation', desc: 'Smart data synchronization' },
        { icon: Settings, label: 'Process Automation', desc: 'Streamline manual tasks' },
      ]
    },
    {
      title: 'AI Communication',
      items: [
        { icon: Phone, label: 'AI Voice Agents', desc: '24/7 intelligent call handling' },
        { icon: MessageSquare, label: 'AI Chat Agents', desc: 'Smart customer support' },
        { icon: Target, label: 'Lead Qualification AI', desc: 'Automated sales pipelines' },
      ]
    },
    {
      title: 'Development',
      items: [
        { icon: Globe, label: 'Website Development', desc: 'Premium conversion-focused sites' },
        { icon: Smartphone, label: 'App Development', desc: 'Native & cross-platform apps' },
        { icon: Code, label: 'SaaS Development', desc: 'Scalable software solutions' },
      ]
    }
  ],
  Customers: [
    { icon: Briefcase, label: 'Startups', desc: 'Scale faster with AI' },
    { icon: Users, label: 'Agencies', desc: 'Automate client delivery' },
    { icon: Store, label: 'Ecommerce Brands', desc: 'Smart customer retention' },
    { icon: MapPin, label: 'Local Businesses', desc: '24/7 customer service' },
    { icon: Building2, label: 'Enterprise Teams', desc: 'Custom enterprise AI solutions' },
  ],
  Company: [
    { icon: Building, label: 'About Agenise', desc: 'Our mission and team' },
    { icon: GitBranch, label: 'Our Process', desc: 'How we build systems' },
    { icon: FileText, label: 'Case Studies', desc: 'Success stories' },
    { icon: PhoneCall, label: 'Contact', desc: 'Get in touch with us' },
  ],
  Resources: [
    { icon: BookOpen, label: 'Blog', desc: 'Latest insights and news' },
    { icon: Lightbulb, label: 'AI Guides', desc: 'Learn about AI automation' },
    { icon: FileBox, label: 'Automation Resources', desc: 'Tools and templates' },
    { icon: Book, label: 'Documentation', desc: 'Technical documentation' },
  ]
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Handle scroll event for sticky navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  return (
    <>
      <header className={`nav-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container-agenise max-w-[1400px]">
          <div className="flex items-center justify-between">
            
            {/* ── LEFT: Logo ────────────────────────────────────────────── */}
            <a href="/" className="flex items-center z-50 group">
              <img src="/agenise_bg.png" alt="Agenise" className="w-[180px] md:w-[240px] -my-[50px] md:-my-[60px] -ml-[15px] object-contain transition-transform duration-300 group-hover:scale-105 origin-left" style={{ mixBlendMode: 'multiply' }} />
            </a>

            {/* ── CENTER: Desktop Navigation Container ────────────────────── */}
            <div className="hidden lg:flex nav-glass-pill relative z-50">
              {['Services', 'Customers', 'Company', 'Careers', 'Resources', 'Get in touch'].map((item) => (
                <div key={item} className="nav-item-wrapper relative group">
                  <button className="nav-link flex items-center gap-1">
                    {item}
                    {navData[item] && (
                      <ChevronDown size={14} className="opacity-50 group-hover:rotate-180 transition-transform duration-300" />
                    )}
                  </button>

                  {/* Dropdown Menu (only if data exists) */}
                  {navData[item] && (
                    <div className="nav-dropdown">
                      {Array.isArray(navData[item]) && !navData[item][0].items ? (
                        /* Simple List Dropdown (Customers, Company, Resources) */
                        <div className="flex flex-col gap-1">
                          {navData[item].map((subItem, idx) => (
                            <a href={`#${subItem.label.replace(/\s+/g, '-').toLowerCase()}`} key={idx} className="dropdown-item group/item">
                              <div className="dropdown-icon">
                                <subItem.icon size={18} strokeWidth={2} />
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-[#0f172a] group-hover/item:text-brand-purple transition-colors">
                                  {subItem.label}
                                </p>
                                <p className="text-xs text-[#64748b]">{subItem.desc}</p>
                              </div>
                            </a>
                          ))}
                        </div>
                      ) : (
                        /* Complex Multi-column Dropdown (Services) */
                        <div className="grid grid-cols-3 gap-8 p-2 min-w-[700px]">
                          {navData[item].map((section, sIdx) => (
                            <div key={sIdx}>
                              <h4 className="text-xs font-bold uppercase tracking-wider text-[#94a3b8] mb-3 px-2">
                                {section.title}
                              </h4>
                              <div className="flex flex-col gap-1">
                                {section.items.map((subItem, idx) => (
                                  <a href={`#${subItem.label.replace(/\s+/g, '-').toLowerCase()}`} key={idx} className="dropdown-item group/item">
                                    <div className="dropdown-icon">
                                      <subItem.icon size={16} strokeWidth={2} />
                                    </div>
                                    <div>
                                      <p className="text-sm font-semibold text-[#0f172a] group-hover/item:text-brand-purple transition-colors">
                                        {subItem.label}
                                      </p>
                                      <p className="text-xs text-[#64748b] line-clamp-1">{subItem.desc}</p>
                                    </div>
                                  </a>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* ── RIGHT: Search Button (Desktop) & Hamburger (Mobile) ───── */}
            <div className="flex items-center gap-3 z-50">
              <button className="nav-search-btn hidden lg:flex" aria-label="Search">
                <Search size={18} strokeWidth={2.5} />
              </button>

              <button 
                className="lg:hidden w-10 h-10 rounded-full bg-white/80 backdrop-blur-md border border-white flex items-center justify-center text-[#0f172a] shadow-sm"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open Menu"
              >
                <Menu size={20} />
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* ── Mobile Menu Overlay ─────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(24px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            transition={{ duration: 0.4, ease: ease.smooth }}
            className="mobile-menu-overlay"
          >
            {/* Overlay Header */}
            <div className="flex items-center justify-between w-full mb-8">
              <a href="/" className="flex items-center">
                <img src="/agenise_bg.png" alt="Agenise" className="w-[180px] -my-[50px] -ml-[15px] object-contain origin-left" style={{ mixBlendMode: 'multiply' }} />
              </a>
              <button 
                className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md border border-white flex items-center justify-center text-[#0f172a] shadow-sm"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close Menu"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex flex-col gap-6">
              {['Services', 'Customers', 'Company', 'Careers', 'Resources'].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.4, delay: i * 0.05, ease: ease.smooth }}
                >
                  <a href={`#${item.toLowerCase()}`} className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
                    {item}
                  </a>
                  
                  {/* Show mobile sub-items if Services */}
                  {item === 'Services' && (
                    <div className="mt-4 flex flex-col gap-3 pl-4 border-l-2 border-[#e2e8f0]">
                      {navData.Services.map(section => 
                        section.items.map((sub, idx) => (
                          <a href={`#${sub.label.toLowerCase()}`} key={idx} className="text-[#64748b] text-base font-medium py-1">
                            {sub.label}
                          </a>
                        ))
                      )}
                    </div>
                  )}
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="mt-8 pt-8 border-t border-[#e2e8f0] flex flex-col gap-4"
              >
                <button className="w-full py-4 rounded-xl bg-[#0f172a] text-white font-semibold text-lg hover:bg-brand-purple transition-colors">
                  Get in touch
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
