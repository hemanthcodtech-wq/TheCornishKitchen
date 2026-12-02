import { ActionButton } from '../common/Button'
import { ResponsiveImage } from '../common/ResponsiveImage'
import { ScrollReveal } from '../animations/ScrollReveal'
import { WheatIllustration } from '../animations/WheatIllustration'

export function HeritageSection() {
  return (
    <section className="bg-[#38241C] text-[#FFF8EE] py-20 sm:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <ScrollReveal variant="fade-up" className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-3 text-[#C49152]">
              <WheatIllustration className="w-5 h-8" />
              <span className="text-xs uppercase tracking-[0.22em] font-semibold">
                Our Heritage
              </span>
            </div>

            <h2 className="font-display heading-xl text-[#FFF8EE]">
              Approximately 35 Years of Bakery Heritage
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4 border-t border-[#FFF8EE]/15">
              <div>
                <p className="font-display text-2xl sm:text-3xl text-[#C49152]">~35 Years</p>
                <p className="text-xs sm:text-sm text-[#E8D8C3]/85 mt-1">
                  Of local bakery heritage
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl text-[#C49152]">Since 2023</p>
                <p className="text-xs sm:text-sm text-[#E8D8C3]/85 mt-1">
                  Under current ownership
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl text-[#C49152]">Moonta Bay</p>
                <p className="text-xs sm:text-sm text-[#E8D8C3]/85 mt-1">
                  Proudly serving the Copper Coast
                </p>
              </div>
            </div>

            <p className="text-[#E8D8C3]/90 leading-relaxed text-base">
              With approximately 35 years of bakery heritage behind us and our current team at the
              helm since 2023, The Cornish Kitchen remains dedicated to classic baking, freshly
              prepared café meals and genuine local hospitality.
            </p>

            <div className="pt-2">
              <ActionButton to="/about" variant="gold">
                Read Our Story
              </ActionButton>
            </div>
          </ScrollReveal>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-5">
            <ScrollReveal variant="scale-up">
              <div className="rounded-3xl overflow-hidden aspect-[4/5] shadow-xl">
                <ResponsiveImage
                  imageKey="bakerCraft"
                  alt="Hands crimping traditional Cornish pasty dough on a wooden bench"
                  className="w-full h-full object-cover"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal variant="scale-up" delay={0.12} className="pt-8">
              <div className="rounded-3xl overflow-hidden aspect-[4/5] shadow-xl">
                <ResponsiveImage
                  imageKey="bakeryStorefront"
                  alt="The Cornish Kitchen bakery storefront in Moonta Bay"
                  className="w-full h-full object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
