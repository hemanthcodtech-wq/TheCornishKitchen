import { ActionButton } from '../common/Button'
import { ResponsiveImage } from '../common/ResponsiveImage'
import { ScrollReveal } from '../animations/ScrollReveal'

export function LunchSection() {
  return (
    <section className="bg-[#FFF8EE] py-20 sm:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Content */}
          <ScrollReveal variant="fade-right" className="lg:col-span-5 space-y-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#795548] font-semibold">
              Sandwiches &amp; Lunch
            </p>
            <h2 className="font-display heading-lg text-[#30241E]">
              Fresh Flavours for Your Lunch Break
            </h2>
            <p className="text-[#75665D] text-base sm:text-lg leading-relaxed">
              Looking for a satisfying lunch? Discover our range of tasty sandwiches and freshly
              prepared meals, ideal for a quick takeaway or a relaxed break in our café.
            </p>
            <div className="pt-2">
              <ActionButton to="/menu/lunch" variant="primary">
                Explore Lunch Options
              </ActionButton>
            </div>
          </ScrollReveal>

          {/* Large sandwich image + overlapping secondary image */}
          <div className="lg:col-span-7 relative pb-10 sm:pb-12">
            <ScrollReveal variant="clip-reveal">
              <div className="rounded-[2rem] overflow-hidden shadow-xl aspect-[4/3] bg-[#E8D8C3] sm:mr-12">
                <ResponsiveImage
                  imageKey="sandwichesLunch"
                  alt="Freshly made sandwiches and golden toasted sourdough melts"
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal
              variant="scale-up"
              delay={0.18}
              className="hidden sm:block absolute bottom-0 right-0 w-56 md:w-64 rounded-2xl overflow-hidden shadow-2xl border-4 border-[#FFF8EE] aspect-[4/3] bg-[#E8D8C3]"
            >
              <ResponsiveImage
                imageKey="bakedTreats"
                alt="Freshly baked savoury counter favourites ready for lunch"
                className="w-full h-full object-cover"
              />
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
