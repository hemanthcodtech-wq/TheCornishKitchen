import { motion } from 'framer-motion'
import { ResponsiveImage } from '../common/ResponsiveImage'

export function MenuCard({ item, index = 0 }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.25) }}
      className={`group bg-[#FFFFFF] rounded-3xl overflow-hidden border border-[#795548]/12 shadow-xs hover:shadow-lg transition-shadow duration-300 flex flex-col h-full ${
        !item.available ? 'opacity-80' : ''
      }`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#E8D8C3]">
        {item.src ? (
          <img
            src={item.src}
            alt={item.name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <ResponsiveImage
            imageKey={item.imageKey}
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        )}
        <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#FFF8EE]/92 backdrop-blur-xs text-[11px] font-semibold uppercase tracking-wider text-[#38241C]">
          {item.category}
        </span>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-xl text-[#30241E] group-hover:text-[#795548] transition-colors">
              {item.name}
            </h3>
            {typeof item.priceAUD === 'number' && (
              <span className="font-semibold text-[#38241C] shrink-0 text-base">
                ${item.priceAUD.toFixed(2)}
              </span>
            )}
          </div>

          <p className="mt-2 text-sm text-[#75665D] leading-relaxed">{item.description}</p>
        </div>

        <div className="mt-4 pt-3.5 border-t border-[#795548]/10 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span
            className={`font-medium ${
              item.available ? 'text-[#795548]' : 'text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full'
            }`}
          >
            {item.available
              ? 'Available in-store'
              : item.unavailableLabel || 'Currently unavailable'}
          </span>
        </div>
      </div>
    </motion.article>
  )
}
