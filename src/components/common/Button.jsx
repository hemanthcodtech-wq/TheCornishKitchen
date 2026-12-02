import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useMotion } from '../../context/MotionContext'

export function ActionButton({
  to,
  href,
  onClick,
  children,
  variant = 'primary',
  size = 'md',
  showArrow = true,
  className = '',
  type = 'button',
  disabled = false,
  target,
  rel,
  ariaLabel,
}) {
  const btnRef = useRef(null)
  const { prefersReducedMotion } = useMotion()

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !btnRef.current) return
    const rect = btnRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) * 0.14
    const y = (e.clientY - rect.top - rect.height / 2) * 0.14
    btnRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
  }

  const handleMouseLeave = () => {
    if (!btnRef.current) return
    btnRef.current.style.transform = 'translate3d(0, 0, 0)'
  }

  const variants = {
    primary:
      'bg-[#38241C] text-[#FFF8EE] hover:bg-[#795548] border border-[#38241C] hover:border-[#795548]',
    gold:
      'bg-[#C49152] text-[#38241C] hover:bg-[#b58143] border border-[#C49152] font-semibold',
    secondary:
      'bg-[#E8D8C3] text-[#30241E] hover:bg-[#dec7a9] border border-[#d6bfa0]',
    outline:
      'bg-transparent text-[#38241C] border border-[#795548] hover:bg-[#38241C] hover:text-[#FFF8EE]',
    outlineLight:
      'bg-transparent text-[#FFF8EE] border border-[#FFF8EE]/75 hover:bg-[#FFF8EE] hover:text-[#38241C]',
  }

  const sizes = {
    sm: 'px-4 py-2.5 text-sm min-h-[40px]',
    md: 'px-6 py-3.5 text-sm sm:text-base min-h-[46px]',
    lg: 'px-8 py-4 text-base min-h-[52px]',
  }

  const baseClasses = `group inline-flex items-center justify-center gap-2.5 rounded-full font-medium tracking-wide transition-all duration-300 ease-out will-change-transform ${variants[variant]} ${sizes[size]} ${className}`

  const innerContent = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  )

  if (to) {
    return (
      <Link
        ref={btnRef}
        to={to}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        aria-label={ariaLabel}
        className={baseClasses}
      >
        {innerContent}
      </Link>
    )
  }

  if (href) {
    return (
      <a
        ref={btnRef}
        href={href}
        target={target}
        rel={rel}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        aria-label={ariaLabel}
        className={baseClasses}
      >
        {innerContent}
      </a>
    )
  }

  return (
    <button
      ref={btnRef}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label={ariaLabel}
      className={`${baseClasses} disabled:opacity-60 disabled:cursor-not-allowed`}
    >
      {innerContent}
    </button>
  )
}
