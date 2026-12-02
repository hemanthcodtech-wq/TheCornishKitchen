import { ActionButton } from '../common/Button'
import { ResponsiveImage } from '../common/ResponsiveImage'
import { ScrollReveal } from '../animations/ScrollReveal'
import { WheatIllustration } from '../animations/WheatIllustration'

export function WelcomeSection() {
  return (
    <section className="bg-[#FFF8EE] paper-texture py-20 sm:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Split Image */}
          <ScrollReveal variant="clip-reveal" className="lg:col-span-6">
            <div className="relative">
              <div className="rounded-[2rem] overflow-hidden shadow-xl aspect-[4/3] sm:aspect-[5/4] bg-[#E8D8C3]">
                <ResponsiveImage
                  imageKey="cafeInterior"
                  alt="Warm sunlit counter display of golden pies, pasties and timber café tables inside The Cornish Kitchen"
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                />
              </div>
              <div className="hidden sm:flex items-center gap-3 absolute -bottom-6 -right-4 bg-[#38241C] text-[#FFF8EE] px-6 py-4 rounded-2xl shadow-lg">
                <WheatIllustration className="w-5 h-8 text-[#C49152]" />
                <div>
                  <p className="font-display text-lg leading-tight">Moonta Bay</p>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#E8D8C3]">
                    Copper Coast, SA
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Editorial Content */}
          <ScrollReveal variant="fade-up" delay={0.1} className="lg:col-span-6 space-y-6">
            <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.22em] text-[#795548]">
              A LOCAL BAKERY WITH A STORY
            </p>

            <h2 className="heading-xl font-display text-[#30241E]">
              Good Food. Great Coffee.{' '}
              <span className="italic text-[#795548]">A Warm Welcome.</span>
            </h2>

            <div className="space-y-4 text-[#75665D] text-base sm:text-lg leading-relaxed">
              <p>
                With approximately 35 years of history, The Cornish Kitchen has a longstanding
                connection with the local bakery community. Under our ownership since 2023, we
                continue to celebrate traditional bakery favourites while offering a welcoming café
                experience.
              </p>
              <p>
                From golden pies and delicious pasties to freshly prepared sandwiches, satisfying
                breakfast options and quality coffee, there is something to enjoy at any time of
                the day.
              </p>
              <p>
                Whether you are a Moonta Bay local or exploring the beautiful Copper Coast, we
                look forward to welcoming you.
              </p>
            </div>

            <div className="pt-2">
              <ActionButton to="/about" variant="primary" size="md">
                Discover Our Story
              </ActionButton>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
