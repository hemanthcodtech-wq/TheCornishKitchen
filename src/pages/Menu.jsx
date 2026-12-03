import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PageTransition } from '../components/animations/PageTransition'
import { SEO } from '../components/common/SEO'
import { PageHero } from '../components/common/PageHero'
import { MenuBrowser } from '../components/menu/MenuBrowser'
import { FaqAccordion } from '../components/common/FaqAccordion'
import { faqData } from '../data/faqData'

export default function Menu() {
  const [searchParams] = useSearchParams()
  const initialCategory = searchParams.get('category') || 'All Products'

  return (
    <PageTransition>
      <SEO
        title="Our Menu | The Cornish Kitchen — Bakery & Café in Moonta Bay"
        description="Explore our bakery favourites, breakfast options, fresh sandwiches, lunches, barista coffee and cold beverages at The Cornish Kitchen in Moonta Bay."
        path="/menu"
      />

      <PageHero
        eyebrow="Our Menu"
        title="Good Food for Every Kind of Craving"
        description="Explore our bakery favourites, breakfast options, sandwiches, lunches and beverages, all brought together in one delicious menu."
        imageKey="bakedTreats"
        imageAlt="Assorted golden meat pies, Cornish pasties and sausage rolls at The Cornish Kitchen"
        breadcrumbs={[{ label: 'Our Menu' }]}
      />

      <section className="bg-[#FFF8EE] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Dedicated Bakery Menu & Café Menu Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Link
              to="/menu/bakery"
              className="group rounded-3xl bg-[#E8D8C3]/60 hover:bg-[#E8D8C3] border border-[#795548]/15 p-6 sm:p-7 flex items-center justify-between gap-4 transition-colors"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#795548] font-semibold">
                  Dedicated Menu
                </p>
                <h2 className="font-display text-2xl text-[#30241E] mt-1">Bakery Menu</h2>
                <p className="text-sm text-[#75665D] mt-1">
                  Homemade Cornish pasties, homemade pies &amp; classic sausage rolls
                </p>
              </div>
              <span className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#38241C] text-[#FFF8EE] text-xs font-medium">
                <span>View</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>

            <Link
              to="/menu/cafe"
              className="group rounded-3xl bg-[#E8D8C3]/60 hover:bg-[#E8D8C3] border border-[#795548]/15 p-6 sm:p-7 flex items-center justify-between gap-4 transition-colors"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#795548] font-semibold">
                  Dedicated Menu
                </p>
                <h2 className="font-display text-2xl text-[#30241E] mt-1">Café Menu</h2>
                <p className="text-sm text-[#75665D] mt-1">
                  Sandwiches, rolls, hot dogs, steak sandwiches, burgers, breakfast &amp; coffee
                </p>
              </div>
              <span className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#38241C] text-[#FFF8EE] text-xs font-medium">
                <span>View</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          </div>

          <MenuBrowser key={initialCategory} initialCategory={initialCategory} />
        </div>
      </section>

      <section className="bg-[#E8D8C3]/50 py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display heading-md text-[#30241E] mb-8">
            Menu &amp; Ordering Questions
          </h2>
          <FaqAccordion items={faqData.slice(1, 8)} />
        </div>
      </section>
    </PageTransition>
  )
}
