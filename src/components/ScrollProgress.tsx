import { motion, useScroll, useSpring } from 'framer-motion'
import { usePrefersReducedMotion } from '../lib'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const reduced = usePrefersReducedMotion()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-px origin-left bg-brass"
      style={{ scaleX: reduced ? scrollYProgress : scaleX }}
    />
  )
}
