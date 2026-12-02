import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { ScrollReveal } from '../animations/ScrollReveal'
import { ResponsiveImage } from '../common/ResponsiveImage'
import { OrganicWaveDivider } from '../animations/WheatIllustration'

const menuShowcaseCategories = [
  {
    title: 'Pies',
    description:
      'Golden shortcrust and puff pastry filled with rich, savoury braised steak, minced beef and creamy chicken.',
    imageKey: 'meatPie',
    to: '/menu?category=Pies',
  },
  {
    title: 'Sausage Rolls',
    description:
      'Crisp, flaky puff pastry wrapped around seasoned savoury sausage mince, baked golden every day.',
    imageKey: 'sausageRoll',
    to: '/menu?category=Sausage Rolls',
  },
  {
    title: 'Pasties',
    description:
      'Traditional hand-crimped Cornish-style, vegetable and meat & vegetable pasties with hearty fillings.',
    imageKey: 'cornishPasty',
    to: '/menu?category=Pasties',
  },
  {
    title: 'Breakfast',
    description:
      'Bacon & eggs, warm breakfast rolls, toasted breakfast sandwiches and satisfying morning plates.',
    imageKey: 'breakfastSpread',
    to: '/menu/breakfast',
  },
  {
    title: 'Sandwiches & Lunch',
    description:
      'Fresh salad sandwiches, chicken salad, ham & cheese and golden toasted sandwiches for lunch.',
    imageKey: 'sandwichesLunch',
    to: '/menu/lunch',
  },
  {
    title: 'Coffee & Beverages',
    description:
      'Barista-made flat whites, cappuccinos, lattes, teas, iced coffee, iced chocolate and cold drinks.',
    imageKey: 'icedBeverages',
    to: '/menu/drinks',
  },
]

export function MenuShowcaseSection() {
  return (
    <section className="relative bg-[#E8D8C3] pt-20 pb-24 sm:pt-28 sm:pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[#795548] font-semibold mb-3">
              Explore Our Menu
            </p>
            <h2 className="font-display heading-lg text-[#30241E]">
              Something Delicious for Every Appetite
            </h2>
          </div>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#38241C] hover:text-[#795548] underline decoration-[#C49152] underline-offset-4 transition-colors"
          >
            <span>Browse Full Menu</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {menuShowcaseCategories.map((cat, idx) => (
            <ScrollReveal key={cat.title} delay={idx * 0.06} variant="fade-up">
              <Link
                to={cat.to}
                className="group block bg-[#FFF8EE] rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-500 border border-[#795548]/10 hover:border-[#C49152]/45 h-full flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <ResponsiveImage
                    imageKey={cat.imageKey}
                    alt={`${cat.title} at The Cornish Kitchen Moonta Bay`}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#38241C]/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-2xl text-[#30241E] group-hover:text-[#795548] transition-colors">
                      {cat.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#75665D] leading-relaxed">
                      {cat.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#795548]/12 inline-flex items-center gap-2 text-sm font-semibold text-[#38241C] group-hover:text-[#C49152] transition-colors">
                    <span>Explore Menu</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <OrganicWaveDivider fill="#FFF8EE" className="absolute bottom-0 left-0 right-0" />
    </section>
  )
}
