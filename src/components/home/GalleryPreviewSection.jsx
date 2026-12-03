import { useState } from 'react'
import { galleryItems } from '../../data/galleryData'
import { ActionButton } from '../common/Button'
import { Lightbox } from '../common/Lightbox'
import { ResponsiveImage } from '../common/ResponsiveImage'
import { ScrollReveal } from '../animations/ScrollReveal'

export function GalleryPreviewSection() {
  const previewItems = galleryItems.slice(0, 8)
  const [activeIndex, setActiveIndex] = useState(null)

  const layoutSpans = [
    'md:col-span-6 md:row-span-1',
    'md:col-span-6 md:row-span-1',
    'md:col-span-4 md:row-span-2',
    'md:col-span-5 md:row-span-1',
    'md:col-span-3 md:row-span-1',
    'md:col-span-4 md:row-span-1',
    'md:col-span-4 md:row-span-1',
    'md:col-span-4 md:row-span-1',
  ]

  return (
    <section className="bg-[#FFF8EE] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#795548] font-semibold mb-3">
              Gallery Preview
            </p>
            <h2 className="font-display heading-lg text-[#30241E]">
              A Little Taste of The Cornish Kitchen
            </h2>
          </div>
          <ActionButton to="/gallery" variant="outline">
            View Full Gallery
          </ActionButton>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-4 sm:gap-5 auto-rows-[220px] sm:auto-rows-[230px]">
          {previewItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              data-cursor="view"
              aria-label={`Open photo: ${item.title}`}
              className={`group relative rounded-2xl overflow-hidden text-left bg-[#E8D8C3] ${
                layoutSpans[idx] || 'md:col-span-4'
              }`}
            >
              {item.src ? (
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <ResponsiveImage
                  imageKey={item.imageKey}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#231510]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                <div>
                  <span className="text-[11px] uppercase tracking-widest text-[#C49152] font-medium">
                    {item.category}
                  </span>
                  <p className="font-display text-lg text-[#FFF8EE] leading-snug">
                    {item.title}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Lightbox
        items={previewItems}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onSelectIndex={setActiveIndex}
      />
    </section>
  )
}
