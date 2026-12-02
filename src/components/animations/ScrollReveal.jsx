import { motion } from 'framer-motion'
import { useMotion } from '../../context/MotionContext'

export function ScrollReveal({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 0.65,
  className = '',
}) {
  const { prefersReducedMotion } = useMotion()

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  const variants = {
    'fade-up': {
      initial: { opacity: 0, y: 26 },
      whileInView: { opacity: 1, y: 0 },
    },
    'fade-left': {
      initial: { opacity: 0, x: -30 },
      whileInView: { opacity: 1, x: 0 },
    },
    'fade-right': {
      initial: { opacity: 0, x: 30 },
      whileInView: { opacity: 1, x: 0 },
    },
    'scale-up': {
      initial: { opacity: 0, scale: 0.94 },
      whileInView: { opacity: 1, scale: 1 },
    },
    'clip-reveal': {
      initial: { opacity: 0, clipPath: 'inset(8% 0% 8% 0%)' },
      whileInView: { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' },
    },
  }

  const selected = variants[variant] || variants['fade-up']

  return (
    <motion.div
      initial={selected.initial}
      whileInView={selected.whileInView}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
