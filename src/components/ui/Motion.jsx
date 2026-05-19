import React from 'react'
import { motion } from 'framer-motion'
import { fadeUp, fadeIn, scaleReveal, staggerContainer, staggerItem, viewportDefaults } from '@/styles/animations'
import { useReducedMotion } from '@/hooks'

/**
 * MotionSection — Full section wrapper with scroll-triggered fade-up.
 */
export function MotionSection({ children, className = '', variant = 'fadeUp', delay = 0, ...props }) {
  const prefersReduced = useReducedMotion()
  const variants = { fadeUp, fadeIn, scaleReveal }
  const selected = variants[variant] || fadeUp

  if (prefersReduced) {
    return <section className={className} {...props}>{children}</section>
  }

  return (
    <motion.section
      className={className}
      variants={selected}
      initial="hidden"
      whileInView="visible"
      viewport={viewportDefaults}
      transition={{ delay }}
      {...props}
    >
      {children}
    </motion.section>
  )
}

/**
 * MotionDiv — Generic motion div with scroll trigger.
 */
export function MotionDiv({ children, className = '', variant = 'fadeUp', delay = 0, ...props }) {
  const prefersReduced = useReducedMotion()
  const variants = { fadeUp, fadeIn, scaleReveal }
  const selected = variants[variant] || fadeUp

  if (prefersReduced) {
    return <div className={className} {...props}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      variants={selected}
      initial="hidden"
      whileInView="visible"
      viewport={viewportDefaults}
      transition={{ delay }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

/**
 * StaggerGroup — Container that staggers children animations.
 */
export function StaggerGroup({ children, className = '', stagger = 0.1, delay = 0, ...props }) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <div className={className} {...props}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      variants={staggerContainer(stagger, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportDefaults}
      {...props}
    >
      {children}
    </motion.div>
  )
}

/**
 * StaggerChild — Must be a direct child of StaggerGroup.
 */
export function StaggerChild({ children, className = '', ...props }) {
  return (
    <motion.div
      className={className}
      variants={staggerItem}
      {...props}
    >
      {children}
    </motion.div>
  )
}
