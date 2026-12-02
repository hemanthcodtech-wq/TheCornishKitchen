import { Link } from 'react-router-dom'
import { MapPin, Phone, UtensilsCrossed } from 'lucide-react'
import { PageTransition } from '../components/animations/PageTransition'
import { SEO } from '../components/common/SEO'
import { PageHero } from '../components/common/PageHero'
import { ActionButton } from '../components/common/Button'
import { FaqAccordion } from '../components/common/FaqAccordion'
import { ScrollReveal } from '../components/animations/ScrollReveal'
import { businessData } from '../data/businessData'
import { faqData } from '../data/faqData'

const steps = [
  {
    step: 'Step 1',
    icon: UtensilsCrossed,
    title: 'Explore Our Menu',
    text: 'Browse our bakery products, breakfast options, lunch items and beverages.',
  },
  {
    step: 'Step 2',
    icon: Phone,
    title: 'Give Us a Call',
    text: `Call ${businessData.contact.phoneDisplay} to check availability and place your takeaway order if accepted by the bakery.`,
  },
  {
    step: 'Step 3',
    icon: MapPin,
    title: 'Visit Our Bakery',
    text: 'Confirm your order and collection arrangements with our team at 10–12 Ellen Street.',
  },
]

const shortcuts = [
  { label: 'Pies, Pasties & Sausage Rolls', to: '/menu/bakery' },
  { label: 'Breakfast Menu', to: '/menu/breakfast' },
  { label: 'Sandwiches & Lunch', to: '/menu/lunch' },
  { label: 'Coffee & Cold Drinks', to: '/menu/drinks' },
]

export default function Takeaway() {
  return (
    <PageTransition>
      <SEO
        title="Order Takeaway | The Cornish Kitchen — Moonta Bay, SA"
        description="Enquire about takeaway pies, pasties, breakfast, sandwiches and coffee at The Cornish Kitchen in Moonta Bay by calling +61 8 8825 1547."
        path="/takeaway"
      />

      <PageHero
        eyebrow="Takeaway"
        title="Delicious Food, Wherever Your Day Takes You"
        description="Browse our menu and give our friendly team a call to check availability and arrange your takeaway order."
        imageKey="bakedTreats"
        imageAlt="Freshly baked bakery favourites ready for takeaway"
        breadcrumbs={[{ label: 'Takeaway' }]}
      >
        <div className="pt-3 flex flex-wrap gap-3">
          <ActionButton href={businessData.contact.phoneHref} variant="gold" size="lg">
            Call to Order · {businessData.contact.phoneDisplay}
          </ActionButton>
          <ActionButton to="/menu" variant="outlineLight" size="lg">
            Explore Our Menu
          </ActionButton>
        </div>
      </PageHero>

      {/* How It Works */}
      <section className="bg-[#FFF8EE] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-[0.2em] text-[#795548] font-semibold mb-2">
              How It Works
            </p>
            <h2 className="font-display heading-lg text-[#30241E]">
              Simple Phone-Based Takeaway Enquiries
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {steps.map((item, idx) => {
              const Icon = item.icon
              return (
                <ScrollReveal key={item.step} delay={idx * 0.08}>
                  <div className="h-full rounded-3xl bg-[#E8D8C3]/45 border border-[#795548]/15 p-8 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C49152]">
                        {item.step}
                      </span>
                      <div className="w-10 h-10 rounded-full bg-[#38241C] text-[#C49152] flex items-center justify-center">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                    </div>
                    <h3 className="font-display text-2xl text-[#30241E]">{item.title}</h3>
                    <p className="text-[#75665D] leading-relaxed">{item.text}</p>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>

          {/* Menu Shortcuts & Location Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 rounded-3xl bg-[#38241C] text-[#FFF8EE] p-8 sm:p-10 space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl">Menu Category Shortcuts</h2>
              <p className="text-sm text-[#E8D8C3]">
                Explore what&apos;s on our menu before giving our team a call.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {shortcuts.map((s) => (
                  <Link
                    key={s.to}
                    to={s.to}
                    className="px-5 py-3.5 rounded-2xl bg-white/8 hover:bg-[#C49152] hover:text-[#38241C] border border-[#FFF8EE]/15 text-sm font-medium transition-colors"
                  >
                    {s.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-3xl bg-[#E8D8C3]/65 border border-[#795548]/15 p-8 sm:p-10 flex flex-col justify-between space-y-5">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.2em] text-[#795548] font-semibold">
                  Collection Location
                </p>
                <h2 className="font-display text-2xl text-[#30241E]">{businessData.name}</h2>
                <p className="text-sm text-[#30241E]">{businessData.address.full}</p>
                <p className="text-sm text-[#75665D] italic pt-1">
                  {businessData.openingHours.confirmed
                    ? businessData.openingHours.schedule
                        .map((s) => `${s.days}: ${s.hours}`)
                        .join(' · ')
                    : businessData.openingHours.placeholderMessage}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <ActionButton href={businessData.contact.phoneHref} variant="primary">
                  Call to Order
                </ActionButton>
                <ActionButton
                  href={businessData.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                >
                  Directions
                </ActionButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#E8D8C3]/50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display heading-md text-[#30241E] mb-6">Takeaway FAQs</h2>
          <FaqAccordion items={faqData.slice(3, 8)} />
        </div>
      </section>
    </PageTransition>
  )
}
