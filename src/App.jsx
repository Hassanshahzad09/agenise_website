import React from 'react'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/ui/Navbar'
import Hero from './components/sections/Hero'
import LogoMarquee from './components/sections/LogoMarquee'
import Services from './components/sections/Services'
import Process from './components/sections/Process'
import Showcase from './components/sections/Showcase'
import WhyChoose from './components/sections/WhyChoose'
import Testimonials from './components/sections/Testimonials'
import FAQ from './components/sections/FAQ'
import CTA from './components/sections/CTA'
import Footer from './components/sections/Footer'
import BackgroundBlobs from './components/ui/BackgroundBlobs'

/**
 * AGENISE — App Shell
 *
 * Complete website with all sections rendered in sequence.
 */

export default function App() {
  return (
    <AnimatePresence mode="wait">
      <main className="relative">
        <BackgroundBlobs />
        <Navbar />
        <Hero />
        <LogoMarquee />
        <Services />
        <Process />
        <Showcase />
        <WhyChoose />
        <Testimonials />
        <FAQ />
        <CTA />
        <Footer />
      </main>
    </AnimatePresence>
  )
}
