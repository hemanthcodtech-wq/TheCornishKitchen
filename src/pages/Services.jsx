import { SEO } from '../components/common/SEO'
import { PageTransition } from '../components/animations/PageTransition'
import { ResponsiveImage } from '../components/common/ResponsiveImage'
import { LocalBakeryTag } from '../components/common/PageHero'
import { ServiceAlternatingBlock } from '../components/services/ServiceAlternatingBlock'
import { servicesData } from '../data/servicesData'

export default function Services() {
  return (
    <PageTransition>
      <SEO
        title="Our Services | The Cornish Kitchen — Bakery, Café & Takeaway"
        description="Explore bakery products, café breakfast, freshly made sandwiches and lunch, and convenient takeaway food & beverages at The Cornish Kitchen in Moonta Bay."
        path="/services"
      />

      {/* Hero */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 bg-[#38241C] text-[#FFF8EE] overflow-hidden">
        <div className="absolute inset-0">
          <ResponsiveImage
            imageKey="cafeInterior"
            alt="The Cornish Kitchen bakery counter and café service"
            priority
            sizes="100vw"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#38241C] via-[#38241C]/70 to-[#38241C]/40" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-4">
            <LocalBakeryTag />
          </div>
          <p className="text-xs uppercase tracking-[0.22em] text-[#C49152] font-semibold mb-3">
            Our Services
          </p>
          <h1 className="font-display heading-xl text-[#FFF8EE]">
            Great Food, Great Service, Every Day
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#E8D8C3] max-w-2xl mx-auto">
            From golden bakery favourites to relaxed café dining and convenient takeaway in Moonta
            Bay.
          </p>
        </div>
      </section>

      {/* Alternating Service Sections */}
      <section className="bg-[#FFF8EE] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 sm:space-y-28">
          {servicesData.map((service, idx) => (
            <ServiceAlternatingBlock
              key={service.slug}
              service={service}
              reversed={idx % 2 === 1}
            />
          ))}
        </div>
      </section>
    </PageTransition>
  )
}
