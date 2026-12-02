import { Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react'
import { businessData } from '../../data/businessData'
import { ActionButton } from '../common/Button'
import { ScrollReveal } from '../animations/ScrollReveal'

export function FindUsSection() {
  return (
    <section className="bg-[#E8D8C3]/55 py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <ScrollReveal variant="fade-up" className="lg:col-span-5 space-y-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#795548] font-semibold">
              Find Us
            </p>
            <h2 className="font-display heading-lg text-[#30241E]">
              Come Say Hello!
            </h2>
            <p className="text-[#75665D] text-base sm:text-lg leading-relaxed">
              Whether you&apos;re stopping by for breakfast, enjoying your lunch break or
              exploring Moonta Bay, we&apos;d love to welcome you to The Cornish Kitchen.
            </p>

            <div className="space-y-4 pt-2 text-sm sm:text-base">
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
                  <p className="text-[#75665D]">
                    {businessData.openingHours.confirmed
                      ? businessData.openingHours.schedule
                          .map((s) => `${s.days}: ${s.hours}`)
                          .join(' · ')
                      : businessData.openingHours.placeholderMessage}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <ActionButton
                href={businessData.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
              >
                <span className="inline-flex items-center gap-2">
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  Get Directions
                </span>
              </ActionButton>
              <ActionButton href={businessData.contact.phoneHref} variant="outline">
                Call Now
              </ActionButton>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="scale-up" className="lg:col-span-7">
            <div className="rounded-[2rem] overflow-hidden shadow-xl border border-[#795548]/15 bg-[#FFF8EE] h-[360px] sm:h-[440px]">
              <iframe
                title="Google Map showing The Cornish Kitchen at 10-12 Ellen Street, Moonta Bay SA 5558"
                src={businessData.maps.embedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
