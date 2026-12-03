import { AlertCircle, ArrowRight, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageTransition } from '../components/animations/PageTransition'
import { SEO } from '../components/common/SEO'
import { PageHero } from '../components/common/PageHero'
import { MenuCard } from '../components/menu/MenuCard'
import { ActionButton } from '../components/common/Button'
import { menuItems } from '../data/menuData'
import { businessData } from '../data/businessData'

const bakerySections = [
  {
    title: 'Homemade Cornish Pasties',
    items: menuItems.filter((i) => i.category === 'Homemade Cornish Pasties'),
  },
  {
    title: 'Homemade Pies',
    items: menuItems.filter((i) => i.category === 'Homemade Pies'),
  },
  {
    title: 'Sausage Rolls',
    items: menuItems.filter((i) => i.category === 'Sausage Rolls'),
  },
]

export default function BakeryMenu() {
  return (
    <PageTransition>
      <SEO
        title="Bakery Menu | The Cornish Kitchen — Homemade Pies, Pasties & Sausage Rolls"
        description="Traditional flavours, freshly baked goodness. Explore homemade Cornish pasties, homemade meat & chicken pies, and classic sausage rolls at The Cornish Kitchen in Moonta Bay."
        path="/menu/bakery"
      />

      <PageHero
        eyebrow="The Cornish Kitchen · Bakery Menu"
        title="Traditional Flavours. Freshly Baked Goodness."
        description="Freshly prepared bakery favourites—homemade Cornish pasties, homemade pies and classic sausage rolls—perfect for lunch or a quick bite."
        imageKey="cornishPasty"
        imageAlt="Homemade Cornish pasties and baked goods at The Cornish Kitchen"
        breadcrumbs={[{ label: 'Our Menu', to: '/menu' }, { label: 'Bakery Menu' }]}
      >
        <div className="flex flex-wrap gap-3">
          <Link
            to="/menu/cafe"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C49152] text-[#38241C] text-sm font-semibold hover:bg-[#FFF8EE] transition-colors"
          >
            <span>Switch to Café Menu</span>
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
          <div className="rounded-2xl bg-[#E8D8C3]/55 border border-[#795548]/15 p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[#795548] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-[#30241E] leading-relaxed">
              <strong>Ask our team about today&apos;s freshly baked selections.</strong>{' '}
              {businessData.allergyNotice}
            </p>
          </div>

          {bakerySections.map((section) => (
            <div key={section.title} className="space-y-7">
              <div className="border-b border-[#795548]/20 pb-3 flex items-baseline justify-between gap-4">
                <h2 className="font-display heading-md text-[#30241E]">{section.title}</h2>
                <span className="text-xs uppercase tracking-widest text-[#795548] font-semibold">
                  {section.items.length} {section.items.length === 1 ? 'item' : 'items'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
                {section.items.map((item, idx) => (
                  <MenuCard key={item.id} item={item} index={idx} />
                ))}
              </div>
            </div>
          ))}

          {/* Footer CTA */}
          <div className="rounded-3xl bg-[#38241C] text-[#FFF8EE] p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl">
                Freshly Prepared Bakery Favourites
              </h2>
              <p className="text-sm sm:text-base text-[#E8D8C3] mt-1.5">
                Call ahead on {businessData.contact.phoneDisplay} to check today&apos;s warm
                counter availability or explore our Café Menu.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <ActionButton href={businessData.contact.phoneHref} variant="gold" showArrow={false}>
                <Phone className="w-4 h-4 mr-1 inline" aria-hidden="true" />
                Call {businessData.contact.phoneDisplay}
              </ActionButton>
              <ActionButton to="/menu/cafe" variant="outlineLight">
                Explore Café Menu
              </ActionButton>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
