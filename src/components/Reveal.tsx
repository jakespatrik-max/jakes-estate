import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { luxEase, usePrefersReducedMotion } from '../lib'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}

export function Reveal({ children, className, delay = 0, y = 28 }: RevealProps) {
  const reduced = usePrefersReducedMotion()

  if (reduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.9, delay, ease: luxEase }}
    >
      {children}
    </motion.div>
  )
}

export function Hairline({ className = '' }: { className?: string }) {
  const reduced = usePrefersReducedMotion()

  if (reduced) {
    return <div className={`hairline origin-left ${className}`} />
  }

  return (
    <motion.div
      className={`hairline origin-left ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 1.1, ease: luxEase }}
    />
  )
}

export function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.28em] text-brass">
      {children}
    </p>
  )
}
