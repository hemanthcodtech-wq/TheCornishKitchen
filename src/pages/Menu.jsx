import { useSearchParams } from 'react-router-dom'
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
