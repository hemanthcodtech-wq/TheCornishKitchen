import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { PageTransition } from '../components/animations/PageTransition'
import { SEO } from '../components/common/SEO'
import { PageHero } from '../components/common/PageHero'
import { ResponsiveImage } from '../components/common/ResponsiveImage'
import { Lightbox } from '../components/common/Lightbox'
import { galleryCategories, galleryItems } from '../data/galleryData'

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeIndex, setActiveIndex] = useState(null)

  const visibleItems = useMemo(() => {
    if (selectedCategory === 'All') return galleryItems
    return galleryItems.filter((item) => item.category === selectedCategory)
  }, [selectedCategory])

  return (
    <PageTransition>
      <SEO
        title="Gallery | The Cornish Kitchen — Moonta Bay Bakery & Café"
        description="Explore photographs of freshly baked pies, Cornish pasties, sausage rolls, breakfast dishes, sandwiches, coffee and our welcoming Moonta Bay café."
        path="/gallery"
      />

      <PageHero
        eyebrow="Gallery"
        title="Fresh Flavours, Beautiful Moments"
        description="A closer look at our golden bakery favourites, café breakfast spreads, sandwiches, espresso coffee and Moonta Bay storefront."
        imageKey="cafeInterior"
        imageAlt="Inside The Cornish Kitchen bakery and café"
        breadcrumbs={[{ label: 'Gallery' }]}
      />

      <section className="bg-[#FFF8EE] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Category Filter Tabs */}
          <div
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
            role="tablist"
            aria-label="Gallery categories"
          >
            {galleryCategories.map((cat) => {
              const isActive = selectedCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#FFF8EE]'
                      : 'text-[#30241E] hover:bg-[#E8D8C3]'
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="activeGalleryFilterPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#38241C]"
                      aria-hidden="true"
                    />
                  ) : (
                    <span
                      className="absolute inset-0 rounded-full bg-[#E8D8C3]/65 -z-10"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              )
            })}
          </div>

          {/* Responsive Masonry Layout */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {visibleItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="break-inside-avoid"
              >
                <button
                  type="button"
                  data-cursor="view"
                  onClick={() => setActiveIndex(idx)}
                  className="group relative block w-full rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 text-left bg-[#E8D8C3]"
                  aria-label={`Open ${item.title} in full-screen lightbox`}
                >
                  {item.src ? (
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <ResponsiveImage
                      imageKey={item.imageKey}
                      alt={item.alt}
                      className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                  <div className="p-4 sm:p-5 bg-[#FFFFFF] border-t border-[#795548]/10">
                    <span className="text-[11px] uppercase tracking-wider text-[#C49152] font-semibold">
                      {item.category}
                    </span>
                    <h2 className="font-display text-lg text-[#30241E] mt-0.5">{item.title}</h2>
                  </div>
                </button>
              </motion.div>
            ))}
          </div>

          <p className="text-xs text-[#75665D] italic text-center pt-4">
            Real moments, freshly baked favourites and heritage pieces from The Cornish Kitchen in
            Moonta Bay.
          </p>
        </div>
      </section>

      <Lightbox
        items={visibleItems}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onSelectIndex={setActiveIndex}
      />
    </PageTransition>
  )
}
