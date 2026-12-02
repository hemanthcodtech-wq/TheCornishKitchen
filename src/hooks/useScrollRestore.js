import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useMotion } from '../context/MotionContext'

export function useScrollRestore() {
  const { pathname, search } = useLocation()
  const { lenis } = useMotion()

  useEffect(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }

    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })

    return () => cancelAnimationFrame(rafId)
  }, [pathname, search, lenis])
}
