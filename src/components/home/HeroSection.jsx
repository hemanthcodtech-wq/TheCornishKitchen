import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Coffee, Croissant, Users, Utensils } from 'lucide-react'
import { OrganicWaveDivider } from '../animations/WheatIllustration'
import { useMotion } from '../../context/MotionContext'
import { getImage } from '../../utils/images'
import logoImg from '../../assets/logo/logo.png'

gsap.registerPlugin(ScrollTrigger)

const heroHighlights = [
  { icon: Coffee, label: 'Great Coffee' },
  { icon: Croissant, label: 'Freshly Baked Goods' },
  { icon: Utensils, label: 'Breakfast & Lunch' },
  { icon: Users, label: 'Dine In & Enjoy' },
]

export function HeroSection() {
  const sectionRef = useRef(null)
  const bgRef = useRef(null)
  const { prefersReducedMotion } = useMotion()
  const heroImg = getImage('heroBakery')

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { scale: 1.08 },
        { scale: 1.02, duration: 1.8, ease: 'power3.out' }
      )

      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        delay: 0.12,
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
      className="relative min-h-[94vh] lg:min-h-screen flex items-center pt-28 pb-24 overflow-hidden bg-[#231510]"
    >
      {/* Background image with rich espresso left scrim */}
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
          className="absolute inset-0 bg-gradient-to-r from-[#1e120d]/95 via-[#231510]/72 to-[#231510]/20"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1e120d]/85 via-transparent to-[#1e120d]/35"
          aria-hidden="true"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-xl">
          {/* Heritage Eyebrow */}
          <p className="hero-stagger text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-[#E8D8C3]/90 mb-4">
            OVER 45 YEARS OF BAKERY HERITAGE · MOONTA BAY, SA
          </p>

          {/* Vintage Bakery Crest Plaque with Logo */}
          <div className="hero-stagger inline-block rounded-2xl bg-[#FFF8EE] border-2 border-[#795548] p-1.5 shadow-xl mb-6">
            <div className="rounded-xl border border-[#C49152]/65 px-5 sm:px-7 py-3.5 text-center">
              <img
                src={logoImg}
                alt="The Cornish Kitchen — Home of the Home-Made Cornish Pasty"
                className="h-14 sm:h-16 md:h-20 w-auto object-contain mx-auto"
              />
              <div className="mt-2.5 flex items-center justify-center gap-2.5 text-[10px] sm:text-xs font-semibold tracking-[0.2em] text-[#795548] uppercase">
                <span className="w-5 h-px bg-[#C49152]" aria-hidden="true" />
                <span>BAKERY · CAFE · TAKEAWAY</span>
                <span className="w-5 h-px bg-[#C49152]" aria-hidden="true" />
              </div>
            </div>
          </div>

          {/* Script + Editorial Heading */}
          <h1 className="hero-stagger text-[#FFF8EE]">
            <span className="block font-script text-4xl sm:text-5xl lg:text-6xl text-[#FFF8EE] leading-none">
              Your Local
            </span>
            <span className="block font-display italic font-bold text-4xl sm:text-6xl lg:text-[4.2rem] text-[#E6A94D] leading-[1.05] mt-1">
              Bakery &amp; Cafe.
            </span>
          </h1>

          {/* Supporting Copy */}
          <p className="hero-stagger mt-5 text-base sm:text-lg text-[#FFF8EE]/90 leading-relaxed max-w-lg">
            Freshly baked favourites, delicious breakfast, quality coffee and welcoming café dining
            in the heart of Moonta Bay.
          </p>

          {/* Dual Menu Pill CTAs */}
          <div className="hero-stagger mt-7 flex flex-wrap items-center gap-3.5">
            <Link
              to="/menu/cafe"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#C49152] hover:bg-[#d39e5d] text-[#FFF8EE] font-medium px-6 py-3.5 text-sm sm:text-base shadow-lg transition-all duration-300"
            >
              <Coffee className="w-4 h-4" aria-hidden="true" />
              <span>Explore Cafe Menu</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <Link
              to="/menu/bakery"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#231510]/65 hover:bg-[#38241C] border border-[#FFF8EE]/70 text-[#FFF8EE] font-medium px-6 py-3.5 text-sm sm:text-base backdrop-blur-xs transition-all duration-300"
            >
              <Croissant className="w-4 h-4 text-[#E6A94D]" aria-hidden="true" />
              <span>Bakery Menu</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Bottom 4-Icon Feature Strip */}
          <div className="hero-stagger mt-9 pt-6 border-t border-[#FFF8EE]/20 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-0 sm:divide-x sm:divide-[#FFF8EE]/20 max-w-lg">
            {heroHighlights.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.label}
                  className="flex flex-col items-center text-center sm:px-3 gap-1.5"
                >
                  <Icon className="w-5 h-5 text-[#E6A94D]" strokeWidth={1.6} aria-hidden="true" />
                  <span className="text-xs font-medium text-[#FFF8EE]/90 leading-tight">
                    {item.label}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Organic curve into cream */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <OrganicWaveDivider fill="#FFF8EE" />
      </div>
    </section>
  )
}
