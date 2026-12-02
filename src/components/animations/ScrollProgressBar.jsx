import { motion, useScroll, useSpring } from 'framer-motion'
import { useMotion } from '../../context/MotionContext'

export function ScrollProgressBar() {
  const { prefersReducedMotion } = useMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  })

  if (prefersReducedMotion) return null

  return (
    <motion.div
      style={{ scaleX, transformOrigin: 'left center' }}
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#795548] via-[#C49152] to-[#E8D8C3] z-[70] pointer-events-none"
      aria-hidden="true"
    />
  )
}
