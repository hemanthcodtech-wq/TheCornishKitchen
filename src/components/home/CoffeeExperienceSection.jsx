import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ActionButton } from '../common/Button'
import { CoffeeSteam } from '../animations/WheatIllustration'
import { ScrollReveal } from '../animations/ScrollReveal'
import { useMotion } from '../../context/MotionContext'
import { getImage } from '../../utils/images'

gsap.registerPlugin(ScrollTrigger)

export function CoffeeExperienceSection() {
  const sectionRef = useRef(null)
  const bgRef = useRef(null)
  const { prefersReducedMotion } = useMotion()
  const coffeeImg = getImage('coffeeExperience')

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !bgRef.current) return undefined

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <section
      ref={sectionRef}
      className="relative py-28 sm:py-36 overflow-hidden bg-[#38241C] text-[#FFF8EE]"
    >
      <div ref={bgRef} className="absolute -inset-y-12 inset-x-0 will-change-transform">
        <img
          src={coffeeImg.lg}
          alt="Barista pouring silky steamed milk into espresso at The Cornish Kitchen"
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 bg-[#2b1a14]/75"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal variant="fade-up" className="space-y-6 flex flex-col items-center">
          <CoffeeSteam className="w-16 h-12 text-[#C49152]" />

          <p className="text-xs uppercase tracking-[0.22em] text-[#E8D8C3] font-medium">
            The Coffee Experience
          </p>

          <h2 className="font-display heading-xl text-[#FFF8EE]">
            Every Great Day Deserves a Great Coffee
          </h2>

          <p className="text-base sm:text-lg text-[#E8D8C3]/90 max-w-2xl leading-relaxed">
            Take a moment to relax, catch up with friends or enjoy your favourite coffee alongside
            something delicious from our bakery.
          </p>

          <div className="pt-3">
            <ActionButton to="/menu/drinks" variant="gold" size="lg">
              Explore Coffee &amp; Drinks
            </ActionButton>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
