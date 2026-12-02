import { Phone } from 'lucide-react'
import { businessData } from '../../data/businessData'
import { ActionButton } from '../common/Button'
import { ResponsiveImage } from '../common/ResponsiveImage'
import { ScrollReveal } from '../animations/ScrollReveal'

export function TakeawaySection() {
  return (
    <section className="bg-[#E8D8C3]/55 py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[2rem] overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-12 bg-[#FFF8EE]">
          <div className="lg:col-span-7 aspect-[4/3] lg:aspect-auto min-h-[300px] overflow-hidden">
            <ResponsiveImage
              imageKey="bakedTreats"
              alt="Freshly baked pies, pasties and sausage rolls ready for takeaway"
              className="w-full h-full object-cover"
            />
          </div>

          <ScrollReveal
            variant="fade-up"
            className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-center bg-[#FFF8EE]"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-[#795548] font-semibold mb-3">
              Takeaway
            </p>
            <h2 className="font-display heading-lg text-[#30241E]">
              Your Favourites, Ready to Go
            </h2>
            <p className="mt-4 text-[#75665D] text-base leading-relaxed">
              Whether you're heading to work, planning a day out or simply looking for something
              delicious, our takeaway options make it easy to enjoy your favourite food and
              beverages.
            </p>
            <p className="mt-3 text-sm font-medium text-[#30241E]">
              Call us to enquire about availability and takeaway orders.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <ActionButton href={businessData.contact.phoneHref} variant="primary">
                <span className="inline-flex items-center gap-2">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  Call to Order
                </span>
              </ActionButton>
              <ActionButton to="/menu" variant="outline">
                Explore Menu
              </ActionButton>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
