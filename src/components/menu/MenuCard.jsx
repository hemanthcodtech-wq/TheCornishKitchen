import { motion } from 'framer-motion'
import { ResponsiveImage } from '../common/ResponsiveImage'

export function MenuCard({ item, index = 0 }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.25) }}
      className="group bg-[#FFFFFF] rounded-3xl overflow-hidden border border-[#795548]/12 shadow-xs hover:shadow-lg transition-shadow duration-300 flex flex-col"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#E8D8C3]">
        <ResponsiveImage
          imageKey={item.imageKey}
          alt={`${item.name} — ${item.category} at The Cornish Kitchen`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#38241C]/85 text-[#FFF8EE] text-[11px] font-medium tracking-wide backdrop-blur-xs">
          {item.category}
        </span>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-xl text-[#30241E] leading-snug">
              {item.name}
            </h3>
            {typeof item.priceAUD === 'number' && (
              <span className="shrink-0 font-semibold text-[#795548] text-base">
                ${item.priceAUD.toFixed(2)} AUD
              </span>
            )}
          </div>
          <p className="mt-2 text-sm text-[#75665D] leading-relaxed">{item.description}</p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#795548]/10 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-[#795548] font-medium">
            {item.available ? 'Ask in-store or call for daily availability' : 'Currently unavailable'}
          </span>

          {item.dietary && item.dietary.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {item.dietary.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded-full bg-[#E8D8C3] text-[#30241E]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  )
}
