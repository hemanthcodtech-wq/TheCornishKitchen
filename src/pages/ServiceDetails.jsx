import { Link, Navigate, useParams } from 'react-router-dom'
import { CheckCircle2, ChevronRight, Phone } from 'lucide-react'
import { SEO } from '../components/common/SEO'
import { PageTransition } from '../components/animations/PageTransition'
import { ResponsiveImage } from '../components/common/ResponsiveImage'
import { LocalBakeryTag } from '../components/common/PageHero'
import { ActionButton } from '../components/common/Button'
import { FaqAccordion } from '../components/common/FaqAccordion'
import { servicesData } from '../data/servicesData'
import { businessData } from '../data/businessData'

export default function ServiceDetails() {
  const { slug } = useParams()
  const service = servicesData.find((s) => s.slug === slug)

  if (!service) {
    return <Navigate to="/services" replace />
  }

  const relatedServices = servicesData.filter((s) => s.slug !== service.slug)

  return (
    <PageTransition>
      <SEO
        title={`${service.title} | The Cornish Kitchen — Moonta Bay`}
        description={service.shortDescription}
        path={`/services/${service.slug}`}
      />

      {/* Hero */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 bg-[#231510] text-[#FFF8EE] overflow-hidden">
        <div className="absolute inset-0">
          <ResponsiveImage
            imageKey={service.imageKey}
            alt={service.title}
            priority
            sizes="100vw"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#231510] via-[#231510]/65 to-[#231510]/35" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#E8D8C3] mb-6">
            <Link to="/" className="hover:text-[#C49152]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
            <Link to="/services" className="hover:text-[#C49152]">
              Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
            <span className="text-[#C49152]">{service.title}</span>
          </nav>

          <div className="mb-4">
            <LocalBakeryTag />
          </div>

          <div className="mb-4">
            <p className="inline-flex items-baseline gap-2 px-4 py-1.5 rounded-full bg-[#38241C]/80 border border-[#C49152]/40">
              <span className="font-script text-xl sm:text-2xl text-[#FFF8EE] leading-none">
                Your Local
              </span>
              <span className="font-display italic font-semibold text-base sm:text-lg text-[#E6A94D]">
                Bakery &amp; Cafe
              </span>
            </p>
          </div>

          <span className="text-xs uppercase tracking-[0.22em] text-[#C49152] font-semibold">
            Service {service.number}
          </span>
          <h1 className="font-display heading-xl text-[#FFF8EE] mt-2">{service.title}</h1>
          <p className="mt-4 text-base sm:text-lg text-[#E8D8C3] max-w-2xl leading-relaxed">
            {service.heroIntro}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-[#FFF8EE] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Highlights + Gallery */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <h2 className="font-display heading-md text-[#30241E]">What to Expect</h2>
              <ul className="space-y-3.5">
                {service.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-base text-[#30241E] bg-[#E8D8C3]/35 p-4 rounded-2xl border border-[#795548]/10"
                  >
                    <CheckCircle2
                      className="w-5 h-5 text-[#795548] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <h3 className="font-display text-lg text-[#30241E] mb-3">
                  Related Menu Categories
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {service.relatedCategories.map((cat) => (
                    <Link
                      key={cat.label}
                      to={cat.to}
                      className="px-4 py-2 rounded-full bg-[#E8D8C3]/65 hover:bg-[#38241C] hover:text-[#FFF8EE] text-sm font-medium text-[#30241E] transition-colors"
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-3xl overflow-hidden shadow-md aspect-[4/3] sm:col-span-2">
                <ResponsiveImage
                  imageKey={service.imageKey}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-3xl overflow-hidden shadow-md aspect-[4/3] sm:col-span-2">
                <ResponsiveImage
                  imageKey={service.secondaryImageKey}
                  alt={`${service.title} at The Cornish Kitchen`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Service FAQs */}
          <div className="max-w-3xl">
            <h2 className="font-display heading-md text-[#30241E] mb-6">
              Frequently Asked Questions
            </h2>
            <FaqAccordion items={service.faqs} />
          </div>

          {/* Related Services */}
          <div>
            <h2 className="font-display heading-md text-[#30241E] mb-6">Other Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/services/${rel.slug}`}
                  className="group bg-[#E8D8C3]/40 hover:bg-[#E8D8C3]/75 rounded-3xl p-6 border border-[#795548]/12 transition-colors"
                >
                  <span className="text-xs font-semibold tracking-widest text-[#C49152]">
                    {rel.number}
                  </span>
                  <h3 className="font-display text-xl text-[#30241E] mt-1 group-hover:text-[#795548]">
                    {rel.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#75665D]">{rel.shortDescription}</p>
                </Link>
              ))}
            </div>
          </div>

          {/* Takeaway & Contact CTA */}
          <div className="rounded-3xl bg-[#38241C] text-[#FFF8EE] p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl">
                Questions or Takeaway Enquiries?
              </h2>
              <p className="text-sm sm:text-base text-[#E8D8C3] mt-1.5">
                Call our Moonta Bay team or visit us at {businessData.address.short}.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <ActionButton href={businessData.contact.phoneHref} variant="gold" showArrow={false}>
                <Phone className="w-4 h-4 mr-1 inline" aria-hidden="true" />
                Call {businessData.contact.phoneDisplay}
              </ActionButton>
              <ActionButton to="/contact" variant="outlineLight">
                Contact Us
              </ActionButton>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
