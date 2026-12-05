import { AlertCircle, ArrowRight, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageTransition } from '../components/animations/PageTransition'
import { SEO } from '../components/common/SEO'
import { PageHero } from '../components/common/PageHero'
import { MenuCard } from '../components/menu/MenuCard'
import { ActionButton } from '../components/common/Button'
import {
  breakfastAndToastieExtras,
  cafeSidesAndExtras,
  drinkExtras,
  menuItems,
  sandwichCustomisations,
} from '../data/menuData'
import { businessData } from '../data/businessData'

const cafeSections = [
  {
    title: 'Breakfast Menu',
    items: menuItems.filter((i) => i.category === 'Breakfast'),
  },
  {
    title: 'Toasted Sandwiches',
    note: 'All toasted sandwich options can be made Gluten Free.',
    items: menuItems.filter((i) => i.category === 'Toasted Sandwiches'),
  },
  {
    title: 'Sandwiches & Rolls',
    items: menuItems.filter((i) => i.category === 'Sandwiches & Rolls'),
  },
  {
    title: 'Hot Dogs',
    items: menuItems.filter((i) => i.category === 'Hot Dogs'),
  },
  {
    title: 'Steak Sandwiches',
    items: menuItems.filter((i) => i.category === 'Steak Sandwiches'),
  },
  {
    title: 'Chicken Burgers',
    items: menuItems.filter((i) => i.category === 'Chicken Burgers'),
  },
  {
    title: 'Hamburgers',
    items: menuItems.filter((i) => i.category === 'Hamburgers'),
  },
  {
    title: 'Café Lunch Specials',
    items: menuItems.filter((i) => i.category === 'Café Lunch Specials'),
  },
  {
    title: 'Coffee & Hot Drinks',
    items: menuItems.filter((i) => i.category === 'Coffee & Hot Drinks'),
  },
  {
    title: 'Non Coffee',
    items: menuItems.filter((i) => i.category === 'Non Coffee'),
  },
  {
    title: 'Teas',
    items: menuItems.filter((i) => i.category === 'Teas'),
  },
  {
    title: 'Cold Drinks',
    items: menuItems.filter((i) => i.category === 'Cold Drinks'),
  },
  {
    title: 'Desserts',
    items: menuItems.filter((i) => i.category === 'Desserts'),
  },
]

export default function CafeMenu() {
  return (
    <PageTransition>
      <SEO
        title="Café Menu | The Cornish Kitchen — Breakfast, Toasties, Burgers & Coffee"
        description="Good food, great coffee and a warm country welcome. Explore breakfast, toasted sandwiches, fresh sandwiches and rolls, burgers, teas, desserts and barista coffee at The Cornish Kitchen."
        path="/menu/cafe"
      />

      <PageHero
        eyebrow="The Cornish Kitchen · Café Menu"
        title="Good Food, Great Coffee & a Warm Country Welcome."
        description="Hearty breakfasts, toasted sandwiches, freshly made sandwiches and rolls, burgers, hot dogs, desserts and barista-made coffee."
        imageKey="cafeInterior"
        imageAlt="The Cornish Kitchen café interior and counter"
        breadcrumbs={[{ label: 'Our Menu', to: '/menu' }, { label: 'Café Menu' }]}
      >
        <div className="flex flex-wrap gap-3">
          <Link
            to="/menu/bakery"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C49152] text-[#38241C] text-sm font-semibold hover:bg-[#FFF8EE] transition-colors"
          >
            <span>Switch to Bakery Menu</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 text-[#FFF8EE] text-sm font-medium hover:bg-white/20 transition-colors"
          >
            <span>View All Menu Items</span>
          </Link>
        </div>
      </PageHero>

      <section className="bg-[#FFF8EE] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Freshly Made Sandwiches Fillings & Salad Options */}
          <div className="rounded-3xl bg-[#E8D8C3]/55 border border-[#795548]/15 p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#795548] font-semibold">
                Freshly Made Sandwiches
              </p>
              <h2 className="font-display text-2xl text-[#30241E] mt-1">
                Choose Your Fresh Fillings
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {sandwichCustomisations.fillings.map((f) => (
                  <span
                    key={f}
                    className="px-3.5 py-1.5 rounded-full bg-[#FFF8EE] text-sm font-medium text-[#30241E] border border-[#795548]/15"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#795548] font-semibold">
                Fresh Salad Options
              </p>
              <h2 className="font-display text-2xl text-[#30241E] mt-1">
                Crisp Garden Salads
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {sandwichCustomisations.saladOptions.map((s) => (
                  <span
                    key={s}
                    className="px-3.5 py-1.5 rounded-full bg-[#FFF8EE] text-sm font-medium text-[#30241E] border border-[#795548]/15"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {cafeSections.map((section) => (
            <div key={section.title} className="space-y-7">
              <div className="border-b border-[#795548]/20 pb-3 flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <h2 className="font-display heading-md text-[#30241E]">{section.title}</h2>
                  {section.note && (
                    <p className="text-sm italic text-[#795548] mt-1">{section.note}</p>
                  )}
                </div>
                <span className="text-xs uppercase tracking-widest text-[#795548] font-semibold">
                  {section.items.length} {section.items.length === 1 ? 'item' : 'items'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                {section.items.map((item, idx) => (
                  <MenuCard key={item.id} item={item} index={idx} />
                ))}
              </div>
            </div>
          ))}

          {/* Drink Extras */}
          <div className="rounded-3xl bg-[#E8D8C3]/55 border border-[#795548]/15 p-7 sm:p-10">
            <p className="text-xs uppercase tracking-[0.2em] text-[#795548] font-semibold">
              Coffee &amp; Tea Add-Ons
            </p>
            <h2 className="font-display heading-md text-[#30241E] mt-1 mb-6">Drink Extras</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {drinkExtras.map((extra) => (
                <div
                  key={extra.name}
                  className="rounded-2xl bg-[#FFF8EE] px-4 py-3.5 border border-[#795548]/12 flex items-center justify-between gap-3"
                >
                  <span className="font-medium text-sm text-[#30241E]">{extra.name}</span>
                  <span className="font-semibold text-sm text-[#795548] shrink-0">
                    {extra.priceLabel}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Breakfast & Toasted Sandwich Extras */}
          <div className="rounded-3xl bg-[#E8D8C3]/55 border border-[#795548]/15 p-7 sm:p-10">
            <p className="text-xs uppercase tracking-[0.2em] text-[#795548] font-semibold">
              Breakfast &amp; Toastie Add-Ons
            </p>
            <h2 className="font-display heading-md text-[#30241E] mt-1 mb-6">
              Breakfast &amp; Sandwich Extras
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {breakfastAndToastieExtras.map((extra) => (
                <div
                  key={extra.name}
                  className="rounded-2xl bg-[#FFF8EE] px-4 py-3.5 border border-[#795548]/12 flex items-center justify-between gap-3"
                >
                  <span className="font-medium text-sm text-[#30241E]">{extra.name}</span>
                  <span className="font-semibold text-sm text-[#795548] shrink-0">
                    {extra.priceLabel}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Café Sides & Extras */}
          <div className="rounded-3xl bg-[#E8D8C3]/55 border border-[#795548]/15 p-7 sm:p-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#795548] font-semibold">
                  Add-Ons &amp; Sides
                </p>
                <h2 className="font-display heading-md text-[#30241E] mt-1">
                  Café Sides &amp; Extras
                </h2>
              </div>
              <p className="text-sm italic text-[#75665D]">
                Includes your choice of sauce where applicable.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {cafeSidesAndExtras.map((extra) => (
                <div
                  key={extra.name}
                  className="rounded-2xl bg-[#FFF8EE] px-4 py-3.5 border border-[#795548]/12 flex items-center justify-between gap-3"
                >
                  <span className="font-medium text-sm text-[#30241E]">{extra.name}</span>
                  <span className="font-semibold text-sm text-[#795548] shrink-0">
                    {extra.priceLabel}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#E8D8C3]/40 border border-[#795548]/15 p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[#795548] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-[#30241E] leading-relaxed">
              <strong>Food Allergy Notice:</strong> {businessData.allergyNotice}
            </p>
          </div>

          {/* CTA */}
          <div className="rounded-3xl bg-[#38241C] text-[#FFF8EE] p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl">
                Visit The Cornish Kitchen
              </h2>
              <p className="text-sm sm:text-base text-[#E8D8C3] mt-1.5">
                Freshly prepared food, bakery favourites and a welcoming café experience in Moonta
                Bay.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <ActionButton href={businessData.contact.phoneHref} variant="gold" showArrow={false}>
                <Phone className="w-4 h-4 mr-1 inline" aria-hidden="true" />
                Call {businessData.contact.phoneDisplay}
              </ActionButton>
              <ActionButton to="/menu/bakery" variant="outlineLight">
                Explore Bakery Menu
              </ActionButton>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
