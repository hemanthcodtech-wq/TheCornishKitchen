import { Award, Coffee, HeartHandshake, MapPinned, ShieldCheck, Sparkles } from 'lucide-react'
import { ScrollReveal } from '../animations/ScrollReveal'

const brandValues = [
  {
    title: 'Quality Food',
    description: 'Honest, hearty ingredients and comforting flavours across every savoury bake and meal.',
    icon: ShieldCheck,
  },
  {
    title: 'Freshly Prepared Products',
    description: 'Sandwiches, breakfast options and traditional bakery favourites prepared with care.',
    icon: Sparkles,
  },
  {
    title: 'Friendly Customer Service',
    description: 'Genuine country-town warmth and welcoming service every time you step through the door.',
    icon: HeartHandshake,
  },
  {
    title: 'Traditional Bakery Favourites',
    description: 'Golden meat pies, hand-crimped Cornish pasties and crisp flaky sausage rolls.',
    icon: Award,
  },
  {
    title: 'Community Connection',
    description: 'Proudly serving Moonta Bay locals, families, workers and Copper Coast visitors.',
    icon: MapPinned,
  },
  {
    title: 'Consistency & Customer Satisfaction',
    description: 'Dependable quality food and great coffee you can count on day after day.',
    icon: Coffee,
  },
]

export function WhyChooseUsSection() {
  return (
    <section className="bg-[#FFF8EE] paper-texture py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-[0.2em] text-[#795548] font-semibold mb-3">
            Why Choose Us
          </p>
          <h2 className="font-display heading-lg text-[#30241E]">
            Your Local Bakery, Your Everyday Favourite
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {brandValues.map((item, idx) => {
            const Icon = item.icon
            return (
              <ScrollReveal key={item.title} delay={idx * 0.06} variant="fade-up">
                <div className="p-7 rounded-3xl bg-[#E8D8C3]/35 border border-[#795548]/12 h-full hover:bg-[#E8D8C3]/60 transition-colors">
                  <div className="w-12 h-12 rounded-2xl bg-[#38241C] text-[#C49152] flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl text-[#30241E]">{item.title}</h3>
                  <p className="mt-2.5 text-sm text-[#75665D] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
