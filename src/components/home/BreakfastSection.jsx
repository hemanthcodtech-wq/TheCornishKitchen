import { ActionButton } from '../common/Button'
import { ResponsiveImage } from '../common/ResponsiveImage'
import { ScrollReveal } from '../animations/ScrollReveal'

export function BreakfastSection() {
  return (
    <section className="bg-[#E8D8C3]/65 py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Breakfast Image */}
          <ScrollReveal variant="clip-reveal" className="lg:col-span-7 order-2 lg:order-1">
            <div className="rounded-[2rem] overflow-hidden shadow-xl aspect-[4/3] bg-[#FFF8EE]">
              <ResponsiveImage
                imageKey="breakfastSpread"
                alt="Freshly cooked eggs, bacon and golden toast breakfast at The Cornish Kitchen"
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
              />
            </div>
          </ScrollReveal>

          {/* Content */}
          <ScrollReveal variant="fade-up" delay={0.1} className="lg:col-span-5 space-y-6 order-1 lg:order-2">
            <p className="text-xs uppercase tracking-[0.2em] text-[#795548] font-semibold">
              Breakfast at The Cornish Kitchen
            </p>
            <h2 className="font-display heading-lg text-[#30241E]">
              Start Your Day the Delicious Way
            </h2>
            <p className="text-[#75665D] text-base sm:text-lg leading-relaxed">
              Make your mornings a little better with delicious breakfast options, freshly prepared
              food and a comforting cup of coffee. Enjoy a relaxed café experience before heading
              to work or exploring Moonta Bay.
            </p>

            <div className="pt-2">
              <ActionButton to="/menu/breakfast" variant="primary">
                View Breakfast Menu
              </ActionButton>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
