import React from 'react'
import { cn } from '@/utils'

/**
 * GlassCard — Premium glassmorphism card with optional gradient border.
 */
export function GlassCard({
  children,
  className = '',
  as: Tag = 'div',
  gradientBorder = false,
  purple = false,
  hover = false,
  ...props
}) {
  const baseClass = purple ? 'glass-purple' : 'glass'
  const hoverClass = hover
    ? 'transition-all duration-base ease-premium hover:scale-[1.02] hover:-translate-y-1 hover:shadow-glass-lg'
    : ''
  const borderClass = gradientBorder ? 'border-gradient' : ''

  return (
    <Tag
      className={cn(baseClass, hoverClass, borderClass, 'rounded-2xl', className)}
      {...props}
    >
      {children}
    </Tag>
  )
}

/**
 * Container — Max-width centered container with responsive horizontal padding.
 */
export function Container({ children, className = '', as: Tag = 'div', narrow = false, ...props }) {
  return (
    <Tag
      className={cn(
        'container-agenise',
        narrow && 'max-w-narrow',
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  )
}

/**
 * Section — Semantic section with standard vertical spacing.
 */
export function Section({ children, className = '', id, ...props }) {
  return (
    <section
      id={id}
      className={cn('section relative', className)}
      {...props}
    >
      {children}
    </section>
  )
}

/**
 * SectionHeader — Reusable section header block (badge + heading + subtext).
 */
export function SectionHeader({
  badge,
  badgeVariant = 'purple',
  heading,
  subheading,
  centered = true,
  className = '',
}) {
  return (
    <div className={cn(
      'mb-16 max-w-3xl',
      centered && 'mx-auto text-center',
      className
    )}>
      {badge && (
        <span className={`badge-${badgeVariant} mb-6 inline-block`}>
          {badge}
        </span>
      )}
      <h2 className="text-clamp-section font-display font-bold text-gradient-white mb-5">
        {heading}
      </h2>
      {subheading && (
        <p className="text-lg text-ink-secondary leading-relaxed max-w-2xl mx-auto">
          {subheading}
        </p>
      )}
    </div>
  )
}

/**
 * Divider — Subtle gradient divider line.
 */
export function Divider({ className = '' }) {
  return <div className={cn('divider', className)} />
}

/**
 * GlowOrb — Ambient background glow orb.
 */
export function GlowOrb({
  color = 'purple',
  size = 400,
  top,
  left,
  right,
  bottom,
  opacity = 0.5,
  className = '',
}) {
  const colorClass = color === 'blue' ? 'orb-blue' : 'orb-purple'
  return (
    <div
      className={cn(colorClass, className)}
      style={{
        width: size,
        height: size,
        top,
        left,
        right,
        bottom,
        opacity,
      }}
      aria-hidden="true"
    />
  )
}
