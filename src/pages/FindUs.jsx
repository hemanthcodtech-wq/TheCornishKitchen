import { Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react'
import { PageTransition } from '../components/animations/PageTransition'
import { SEO } from '../components/common/SEO'
import { PageHero } from '../components/common/PageHero'
import { ActionButton } from '../components/common/Button'
import { ResponsiveImage } from '../components/common/ResponsiveImage'
import { businessData } from '../data/businessData'

export default function FindUs() {
  return (
    <PageTransition>
      <SEO
        title="Find Us | The Cornish Kitchen — 10–12 Ellen Street, Moonta Bay"
        description="Visit The Cornish Kitchen at 10–12 Ellen Street, Moonta Bay, SA 5558. Call +61 8 8825 1547 or get Google Maps directions."
        path="/find-us"
        includeLocalBusinessSchema
      />

      <PageHero
        eyebrow="Visit Us"
        title="Your Local Bakery in Moonta Bay"
        description="Drop in to 10–12 Ellen Street on South Australia's Copper Coast for traditional pies, pasties, breakfast, sandwiches and coffee."
        imageKey="bakeryStorefront"
        imageAlt="Storefront of The Cornish Kitchen at 10-12 Ellen Street, Moonta Bay"
        breadcrumbs={[{ label: 'Find Us' }]}
      />

      <section className="bg-[#FFF8EE] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Business Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl bg-[#E8D8C3]/50 border border-[#795548]/15 p-7 sm:p-8 space-y-5">
                <h2 className="font-display text-2xl sm:text-3xl text-[#30241E]">
                  {businessData.name}
                </h2>

                <div className="space-y-4 text-sm sm:text-base">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#795548] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#30241E]">Address</p>
                      <p className="text-[#75665D]">{businessData.address.full}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#795548] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#30241E]">Phone</p>
                      <a
                        href={businessData.contact.phoneHref}
                        className="text-[#795548] hover:text-[#38241C] underline underline-offset-4"
                      >
                        {businessData.contact.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#795548] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#30241E]">Email</p>
                      <a
                        href={businessData.contact.emailHref}
                        className="text-[#795548] hover:text-[#38241C] underline underline-offset-4"
                      >
                        {businessData.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#795548] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#30241E]">Trading Hours</p>
                      {businessData.openingHours.confirmed ? (
                        businessData.openingHours.schedule.map((slot) => (
                          <p key={slot.days} className="text-[#75665D]">
                            {slot.days}: {slot.hours}
                          </p>
                        ))
                      ) : (
                        <p className="text-[#75665D] italic">
                          {businessData.openingHours.placeholderMessage}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <ActionButton
                    href={businessData.maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    showArrow={false}
                  >
                    <Navigation className="w-4 h-4 mr-1 inline" aria-hidden="true" />
                    Get Directions
                  </ActionButton>
                  <ActionButton
                    href={businessData.contact.phoneHref}
                    variant="outline"
                    showArrow={false}
                  >
                    <Phone className="w-4 h-4 mr-1 inline" aria-hidden="true" />
                    Call Now
                  </ActionButton>
                </div>
              </div>

              <div className="rounded-3xl bg-[#38241C] text-[#FFF8EE] p-7 space-y-4">
                <h3 className="font-display text-xl">Ready to Browse What&apos;s Baking?</h3>
                <p className="text-sm text-[#E8D8C3]">
                  Explore our pies, Cornish pasties, breakfast plates, sandwiches and barista
                  coffees before you arrive.
                </p>
                <ActionButton to="/menu" variant="gold">
                  Explore Our Menu
                </ActionButton>
              </div>
            </div>

            {/* Map + Storefront Photo */}
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-[2rem] overflow-hidden shadow-xl border border-[#795548]/15 aspect-[16/11] bg-[#E8D8C3]">
                <iframe
                  title="Map showing The Cornish Kitchen at 10-12 Ellen Street, Moonta Bay"
                  src={businessData.maps.embedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <div className="rounded-[2rem] overflow-hidden shadow-md aspect-[16/9] bg-[#E8D8C3]">
                <ResponsiveImage
                  imageKey="bakeryStorefront"
                  alt="Welcoming exterior of The Cornish Kitchen in Moonta Bay"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
