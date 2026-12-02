import { useEffect, useRef, useState } from 'react'
import { useMotion } from '../../context/MotionContext'

export function CustomCursor() {
  const { prefersReducedMotion } = useMotion()
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [enabled, setEnabled] = useState(false)
  const [label, setLabel] = useState('')
  const [expanded, setExpanded] = useState(false)
  const [hidden, setHidden] = useState(true)

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') {
      setEnabled(false)
      return undefined
    }

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const updateEnabled = () => setEnabled(pointerQuery.matches)
    updateEnabled()
    pointerQuery.addEventListener('change', updateEnabled)

    return () => pointerQuery.removeEventListener('change', updateEnabled)
  }, [prefersReducedMotion])

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('has-custom-cursor')
      return undefined
    }

    document.body.classList.add('has-custom-cursor')
    let mouseX = -100
    let mouseY = -100
    let ringX = -100
    let ringY = -100
    let rafId = null

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      setHidden(false)

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`
      }

      const target = e.target instanceof Element ? e.target : null
      if (!target) return

      if (target.closest('input, textarea, select, [contenteditable="true"]')) {
        setHidden(true)
        return
      }

      const viewTrigger = target.closest('[data-cursor="view"]')
      if (viewTrigger) {
        setLabel('View')
        setExpanded(true)
        return
      }

      const interactive = target.closest('a, button, [role="button"]')
      if (interactive) {
        setLabel('')
        setExpanded(true)
        return
      }

      setLabel('')
      setExpanded(false)
    }

    const onLeave = () => setHidden(true)

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18
      ringY += (mouseY - ringY) * 0.18
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
      }
      rafId = requestAnimationFrame(animateRing)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    rafId = requestAnimationFrame(animateRing)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [enabled])

  if (!enabled || hidden) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[90]" aria-hidden="true">
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height,background-color,border-color] duration-200 flex items-center justify-center ${
          label
            ? 'w-16 h-16 bg-[#38241C] text-[#FFF8EE] border border-[#C49152]'
            : expanded
              ? 'w-11 h-11 bg-[#C49152]/15 border border-[#795548]/70'
              : 'w-7 h-7 border border-[#795548]/50'
        }`}
      >
        {label && (
          <span className="text-[11px] font-medium uppercase tracking-widest">
            {label}
          </span>
        )}
      </div>
      {!label && (
        <div
          ref={dotRef}
          className="fixed top-0 left-0 w-2 h-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#38241C]"
        />
      )}
    </div>
  )
}
