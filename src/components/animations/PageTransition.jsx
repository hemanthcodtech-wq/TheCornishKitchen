import { motion } from 'framer-motion'
import { useMotion } from '../../context/MotionContext'
import { WheatIllustration } from './WheatIllustration'

export function PageTransition({ children }) {
  const { prefersReducedMotion } = useMotion()

  if (prefersReducedMotion) {
    return <>{children}</>
  }

  return (
    <div className="relative">
      {/* Non-blocking warm cream route transition curtain */}
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ duration: 0.48, ease: [0.76, 0, 0.24, 1] }}
        style={{ transformOrigin: 'top center' }}
        className="fixed inset-0 z-[80] bg-[#FFF8EE] paper-texture pointer-events-none flex items-center justify-center border-b-2 border-[#C49152]/60"
        aria-hidden="true"
      >
        <motion.div
          initial={{ opacity: 0.85, scale: 1 }}
          animate={{ opacity: 0, scale: 0.92 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="flex flex-col items-center gap-2 text-[#795548]"
        >
          <WheatIllustration className="w-6 h-10 text-[#C49152]" />
          <span className="font-display italic text-sm tracking-wide text-[#795548]">
            The Cornish Kitchen
          </span>
        </motion.div>
      </motion.div>

      {/* Secondary warm beige trailing accent */}
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.56, delay: 0.05, ease: [0.76, 0, 0.24, 1] }}
        style={{ transformOrigin: 'top center' }}
        className="fixed inset-0 z-[79] bg-[#E8D8C3] pointer-events-none"
        aria-hidden="true"
      />

      {/* Page content fade & gentle rise */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.38, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  )
}
