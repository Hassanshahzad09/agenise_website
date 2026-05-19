import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utils'
import { hoverLift, ease, dur } from '@/styles/animations'

/**
 * Button — Premium button with variant support.
 * Variants: 'primary' | 'secondary' | 'ghost'
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconRight: IconRight,
  className = '',
  disabled = false,
  as: Tag = 'button',
  href,
  ...props
}) {
  const Comp = href ? 'a' : Tag

  const variantClass = {
    primary:   'btn-primary',
    secondary: 'btn-secondary',
    ghost:     'btn-ghost',
  }[variant]

  const sizeClass = {
    sm: 'text-sm px-4 py-2 rounded-lg',
    md: '',
    lg: 'text-base px-8 py-4 rounded-xl text-[0.9375rem]',
  }[size]

  return (
    <motion.div
      variants={hoverLift}
      initial="rest"
      whileHover="hover"
      whileTap="tap"
      className="inline-block"
    >
      <Comp
        className={cn(variantClass, sizeClass, disabled && 'opacity-50 pointer-events-none', className)}
        href={href}
        disabled={disabled}
        aria-disabled={disabled}
        {...props}
      >
        {Icon && <Icon size={18} strokeWidth={2} aria-hidden="true" />}
        {children}
        {IconRight && <IconRight size={18} strokeWidth={2} aria-hidden="true" />}
      </Comp>
    </motion.div>
  )
}

/**
 * GradientText — Renders text with the brand gradient.
 */
export function GradientText({ children, as: Tag = 'span', className = '' }) {
  return (
    <Tag className={cn('text-gradient', className)}>
      {children}
    </Tag>
  )
}

/**
 * Badge — Inline label / chip.
 */
export function Badge({ children, variant = 'purple', className = '', icon: Icon }) {
  return (
    <span className={cn(`badge-${variant}`, className)}>
      {Icon && <Icon size={12} strokeWidth={2.5} aria-hidden="true" />}
      {children}
    </span>
  )
}
