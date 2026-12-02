import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronDown } from 'lucide-react'
import { ActionButton } from '../common/Button'
import { WheatIllustration, OrganicWaveDivider } from '../animations/WheatIllustration'
import { useMotion } from '../../context/MotionContext'
import { getImage } from '../../utils/images'

gsap.registerPlugin(ScrollTrigger)

export function HeroSection() {
  const sectionRef = useRef(null)
  const bgRef = useRef(null)
  const contentRef = useRef(null)
  const { prefersReducedMotion } = useMotion()
  const heroImg = getImage('heroBakery')

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { scale: 1.09 },
        { scale: 1.02, duration: 1.8, ease: 'power3.out' }
      )

      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        delay: 0.15,
        ease: 'power3.out',
      })

      gsap.to(bgRef.current, {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[92vh] lg:min-h-screen flex items-center pt-28 pb-24 overflow-hidden bg-[#231510]"
    >
      {/* Background image with warm espresso vignette */}
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
        <img
          src={heroImg.lg}
          srcSet={`${heroImg.sm} 720w, ${heroImg.lg} 1600w`}
          sizes="100vw"
          alt="Freshly baked golden Australian meat pies, Cornish pasties, flaky sausage rolls and two ceramic flat white coffees at The Cornish Kitchen"
          fetchPriority="high"
          decoding="sync"
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#231510]/90 via-[#231510]/65 to-[#231510]/30"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#231510]/70 via-transparent to-[#231510]/30"
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
      >
        <div className="max-w-2xl">
          <div className="hero-stagger inline-flex items-center gap-3 text-[#C49152] mb-5">
            <WheatIllustration className="w-5 h-8 text-[#C49152]" />
            <span className="text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-[#E8D8C3]">
              ESTABLISHED APPROXIMATELY 35 YEARS AGO · MOONTA BAY, SA
            </span>
          </div>

          <h1 className="hero-stagger heading-hero font-display text-[#FFF8EE] font-semibold tracking-tight">
            Freshly Baked.
            <span className="block text-[#E8D8C3] italic font-normal mt-1">
              Locally Loved.
            </span>
          </h1>

          <p className="hero-stagger mt-6 text-base sm:text-lg text-[#E8D8C3]/95 leading-relaxed max-w-xl">
            Discover traditional bakery favourites, delicious breakfast options, satisfying
            lunches and quality coffee at The Cornish Kitchen — your welcoming local bakery in
            Moonta Bay.
          </p>

          <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
            <ActionButton to="/menu" variant="gold" size="lg">
              Explore Our Menu
            </ActionButton>
            <ActionButton to="/find-us" variant="outlineLight" size="lg">
              Visit Our Bakery
            </ActionButton>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className="hidden sm:flex flex-col items-center gap-1.5 absolute bottom-12 left-1/2 -translate-x-1/2 z-10 text-[#E8D8C3]/80"
        aria-hidden="true"
      >
        <span className="text-[10px] uppercase tracking-[0.24em]">Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </div>

      {/* Organic curve into cream */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <OrganicWaveDivider fill="#FFF8EE" />
      </div>
    </section>
  )
}
