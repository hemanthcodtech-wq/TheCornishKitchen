import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useMotion } from '../../context/MotionContext'
import { businessData } from '../../data/businessData'
import logoImg from '../../assets/logo/logo.png'

export function SplashScreen() {
  const { splashDone, completeSplash, prefersReducedMotion } = useMotion()
  const [visible, setVisible] = useState(!splashDone)

  useEffect(() => {
    if (splashDone || prefersReducedMotion) {
      setVisible(false)
      completeSplash()
      return undefined
    }

    const exitTimer = setTimeout(() => {
      setVisible(false)
    }, 1450)

    const doneTimer = setTimeout(() => {
      completeSplash()
    }, 1850)

    return () => {
      clearTimeout(exitTimer)
      clearTimeout(doneTimer)
    }
  }, [splashDone, prefersReducedMotion, completeSplash])

  if (splashDone && !visible) return null

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="splash-screen"
          initial={{ opacity: 1, y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FFF8EE] paper-texture px-6"
          role="status"
          aria-label="Loading The Cornish Kitchen"
        >
          <div className="flex flex-col items-center text-center max-w-md">
            {/* Self-drawing Wheat Illustration */}
            <svg
              viewBox="0 0 64 96"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-10 h-14 text-[#C49152] mb-4"
              aria-hidden="true"
            >
              <motion.path
                d="M32 90C32 62 32 34 32 8"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              />
              <motion.path
                d="M32 24C22 20 18 14 21 8C27 11 32 17 32 24ZM32 24C42 20 46 14 43 8C37 11 32 17 32 24ZM32 42C22 38 17 31 20 24C27 28 32 35 32 42ZM32 42C42 38 47 31 44 24C37 28 32 35 32 42ZM32 60C22 56 17 49 20 42C27 46 32 53 32 60ZM32 60C42 56 47 49 44 42C37 46 32 53 32 60Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0.2 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
              />
            </svg>

            {/* Staggered Logo Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={logoImg}
                alt={businessData.name}
                className="h-16 sm:h-20 w-auto object-contain mx-auto"
              />
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.55, ease: 'easeOut' }}
              className="mt-4 font-display italic text-lg sm:text-xl text-[#795548]"
            >
              {businessData.tagline}
            </motion.p>

            {/* Linear Progress Indicator */}
            <div className="mt-6 w-36 h-[2px] bg-[#E8D8C3] rounded-full overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.15, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'left center' }}
                className="h-full w-full bg-[#C49152]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
