import { Link } from 'react-router-dom'
import { PageTransition } from '../components/animations/PageTransition'
import { SEO } from '../components/common/SEO'
import { PageHero } from '../components/common/PageHero'
import { MenuBrowser } from '../components/menu/MenuBrowser'
import { menuGroupMeta } from '../data/menuData'

export default function MenuCategory({ group, groupKey }) {
  const resolvedKey = groupKey || group || 'bakery'
  const meta = menuGroupMeta[resolvedKey] || menuGroupMeta.bakery
  const groupCategories = meta.categories || []
  const categories =
    groupCategories.length > 1 ? ['All Products', ...groupCategories] : groupCategories

  return (
    <PageTransition>
      <SEO
        title={`${meta.title} | The Cornish Kitchen — Moonta Bay`}
        description={meta.description}
        path={`/menu/${meta.slug}`}
      />

      <PageHero
        eyebrow="Our Menu"
        title={meta.heading}
        description={meta.description}
        imageKey={meta.heroImageKey}
        imageAlt={`${meta.title} at The Cornish Kitchen Moonta Bay`}
        breadcrumbs={[
          { label: 'Our Menu', to: '/menu' },
          { label: meta.title },
        ]}
      >
        <div className="pt-2 flex flex-wrap gap-2">
          {Object.values(menuGroupMeta).map((grp) => (
            <Link
              key={grp.slug}
              to={`/menu/${grp.slug}`}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                grp.slug === meta.slug
                  ? 'bg-[#C49152] text-[#38241C]'
                  : 'bg-white/10 text-[#FFF8EE] hover:bg-white/20'
              }`}
            >
              {grp.title}
            </Link>
          ))}
        </div>
      </PageHero>

      <section className="bg-[#FFF8EE] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MenuBrowser
            key={meta.slug}
            initialCategory={categories[0]}
            allowedCategories={categories}
          />
        </div>
      </section>
    </PageTransition>
  )
}
