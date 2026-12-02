import { PageTransition } from '../components/animations/PageTransition'
import { SEO } from '../components/common/SEO'
import { PageHero } from '../components/common/PageHero'
import { ResponsiveImage } from '../components/common/ResponsiveImage'
import { ScrollReveal } from '../components/animations/ScrollReveal'
import { ActionButton } from '../components/common/Button'
import { WhyChooseUsSection } from '../components/home/WhyChooseUsSection'
import { HeritageSection } from '../components/home/HeritageSection'

const coreValues = [
  'Food Quality',
  'Freshness',
  'Customer Satisfaction',
  'Friendly Service',
  'Consistency',
  'Community Connection',
]

export default function About() {
  return (
    <PageTransition>
      <SEO
        title="About Us | The Cornish Kitchen — Bakery & Café in Moonta Bay"
        description="Discover the story behind The Cornish Kitchen in Moonta Bay, South Australia—combining approximately 35 years of bakery heritage with a warm café experience since 2023."
        path="/about"
      />

      <PageHero
        eyebrow="About Us"
        title="Tradition, Taste & a Warm Welcome"
        description="Discover the story behind The Cornish Kitchen."
        imageKey="cafeInterior"
        imageAlt="The welcoming bakery counter and café dining area at The Cornish Kitchen"
        breadcrumbs={[{ label: 'About Us' }]}
      />

      {/* Our Story & Journey Since 2023 */}
      <section className="bg-[#FFF8EE] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <ScrollReveal variant="fade-up" className="lg:col-span-6 space-y-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[#795548] font-semibold">
                Our Story
              </p>
              <h2 className="font-display heading-lg text-[#30241E]">
                A Longstanding Country Bakery Tradition in Moonta Bay
              </h2>
              <div className="space-y-4 text-[#75665D] text-base sm:text-lg leading-relaxed">
                <p>
                  The Cornish Kitchen brings approximately 35 years of bakery heritage together
                  with a welcoming, everyday café experience.
                </p>
                <p>
                  Since taking ownership in 2023, we have continued to focus on delicious bakery
                  favourites, freshly prepared meals, quality coffee and friendly service.
                </p>
                <p>
                  Located in Moonta Bay, South Australia, we welcome locals and visitors looking
                  for a satisfying breakfast, a tasty lunch, a quick takeaway or a relaxing coffee
                  break.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="clip-reveal" className="lg:col-span-6">
              <div className="rounded-[2rem] overflow-hidden shadow-xl aspect-[4/3]">
                <ResponsiveImage
                  imageKey="bakerCraft"
                  alt="Traditional hand-crimped Cornish pasty preparation at The Cornish Kitchen"
                  className="w-full h-full object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Commitment */}
      <section className="bg-[#E8D8C3]/55 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ScrollReveal variant="fade-up">
              <div className="bg-[#FFF8EE] rounded-3xl p-8 sm:p-10 border border-[#795548]/12 h-full space-y-3">
                <p className="text-xs uppercase tracking-[0.2em] text-[#C49152] font-semibold">
                  Our Vision
                </p>
                <h2 className="font-display text-2xl sm:text-3xl text-[#30241E]">
                  Warmth, Flavour &amp; Everyday Community
                </h2>
                <p className="text-[#75665D] leading-relaxed">
                  To be a popular local bakery and café, known for delicious food, quality products
                  and friendly customer service.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="fade-up" delay={0.1}>
              <div className="bg-[#FFF8EE] rounded-3xl p-8 sm:p-10 border border-[#795548]/12 h-full space-y-3">
                <p className="text-xs uppercase tracking-[0.2em] text-[#C49152] font-semibold">
                  Our Mission
                </p>
                <h2 className="font-display text-2xl sm:text-3xl text-[#30241E]">
                  Freshly Prepared With Care
                </h2>
                <p className="text-[#75665D] leading-relaxed">
                  To provide freshly prepared bakery products, homemade-style meals, delicious
                  breakfast options and quality coffee while creating a welcoming experience for
                  locals and visitors.
                </p>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal variant="fade-up">
            <div className="bg-[#38241C] text-[#FFF8EE] rounded-3xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-xs uppercase tracking-[0.2em] text-[#C49152] font-semibold">
                  Our Commitment
                </p>
                <h2 className="font-display text-2xl sm:text-3xl">
                  Making Everyday Moments Special
                </h2>
                <p className="text-[#E8D8C3] leading-relaxed">
                  We believe that good food and friendly service can make everyday moments special.
                  Our aim is to provide a welcoming experience for every customer who visits The
                  Cornish Kitchen.
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-wrap gap-2.5">
                {coreValues.map((value) => (
                  <span
                    key={value}
                    className="px-4 py-2 rounded-full bg-white/10 border border-[#FFF8EE]/15 text-sm text-[#FFF8EE]"
                  >
                    {value}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <HeritageSection />
      <WhyChooseUsSection />

      {/* Visit Us CTA */}
      <section className="bg-[#E8D8C3]/55 py-16 sm:py-20 text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-5">
          <h2 className="font-display heading-lg text-[#30241E]">
            Come Visit Us in Moonta Bay
          </h2>
          <p className="text-[#75665D] text-base sm:text-lg">
            Drop by 10–12 Ellen Street for a golden pasty, freshly brewed coffee or warm café
            meal.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <ActionButton to="/find-us" variant="primary">
              Find Us &amp; Directions
            </ActionButton>
            <ActionButton to="/menu" variant="outline">
              Explore Our Menu
            </ActionButton>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
