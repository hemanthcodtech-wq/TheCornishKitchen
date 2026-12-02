import { Clock, MapPin, Navigation, Phone } from 'lucide-react'
import { businessData } from '../../data/businessData'
import { ScrollReveal } from '../animations/ScrollReveal'

export function InfoStripSection() {
  return (
    <section
      aria-label="Trading hours and location details"
      className="bg-[#FFF8EE] py-8 sm:py-10 border-b border-[#795548]/12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="fade-up">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 lg:divide-x lg:divide-[#795548]/15">
            {/* Trading Hours */}
            <div className="flex items-start gap-3.5 lg:pr-4">
              <div className="w-10 h-10 rounded-full bg-[#E8D8C3]/70 flex items-center justify-center shrink-0 text-[#795548]">
                <Clock className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-base font-semibold text-[#30241E]">
                  Trading Hours
                </h2>
                {businessData.openingHours.confirmed ? (
                  <div className="text-sm text-[#75665D] mt-0.5 space-y-0.5">
                    {businessData.openingHours.schedule.map((slot) => (
                      <p key={slot.days}>
                        {slot.days}: {slot.hours}
                      </p>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-[#75665D] mt-0.5">
                    {businessData.openingHours.placeholderMessage}
                  </p>
                )}
              </div>
            </div>

            {/* Our Location */}
            <div className="flex items-start gap-3.5 lg:px-5">
              <div className="w-10 h-10 rounded-full bg-[#E8D8C3]/70 flex items-center justify-center shrink-0 text-[#795548]">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-base font-semibold text-[#30241E]">
                  Our Location
                </h2>
                <p className="text-sm text-[#75665D] mt-0.5">
                  {businessData.address.full}
                </p>
              </div>
            </div>

            {/* Call Us */}
            <div className="flex items-start gap-3.5 lg:px-5">
              <div className="w-10 h-10 rounded-full bg-[#E8D8C3]/70 flex items-center justify-center shrink-0 text-[#795548]">
                <Phone className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-base font-semibold text-[#30241E]">
                  Call Us
                </h2>
                <a
                  href={businessData.contact.phoneHref}
                  className="text-sm font-medium text-[#795548] hover:text-[#38241C] underline underline-offset-4 mt-0.5 inline-block"
                >
                  {businessData.contact.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Get Directions */}
            <div className="flex items-start gap-3.5 lg:pl-5">
              <div className="w-10 h-10 rounded-full bg-[#E8D8C3]/70 flex items-center justify-center shrink-0 text-[#795548]">
                <Navigation className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-base font-semibold text-[#30241E]">
                  Get Directions
                </h2>
                <a
                  href={businessData.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-[#795548] hover:text-[#38241C] underline underline-offset-4 mt-0.5 inline-block"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
