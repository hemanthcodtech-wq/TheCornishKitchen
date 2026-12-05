import { motion } from 'framer-motion'

export function MenuCard({ item, index = 0 }) {
  const hasPrice = typeof item.priceAUD === 'number'
  const displayPrice = item.priceLabel || (hasPrice ? `$${item.priceAUD.toFixed(2)}` : null)

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: Math.min(index * 0.02, 0.18) }}
      className={`group rounded-2xl bg-[#FFFFFF] hover:bg-[#FFFDF9] border border-[#795548]/14 hover:border-[#C49152]/60 px-5 py-4 sm:px-6 sm:py-5 shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col justify-between ${
        !item.available ? 'opacity-75 bg-[#FFF8EE]/70' : ''
      }`}
    >
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h3 className="font-display text-lg sm:text-xl text-[#30241E] group-hover:text-[#795548] transition-colors">
            {item.name}
          </h3>

          {displayPrice && (
            <>
              <span
                className="hidden sm:block flex-1 border-b border-dotted border-[#795548]/25 mx-1"
                aria-hidden="true"
              />
              <span className="font-semibold text-[#38241C] text-sm sm:text-base shrink-0 tabular-nums">
                {displayPrice}
              </span>
            </>
          )}

          {!item.available && (
            <span className="shrink-0 text-[11px] font-semibold uppercase tracking-wider text-amber-800 bg-amber-100 px-2.5 py-1 rounded-full">
              {item.unavailableLabel || 'Currently unavailable'}
            </span>
          )}
        </div>

        <p className="mt-1.5 text-sm text-[#75665D] leading-relaxed">{item.description}</p>
      </div>

      <div className="mt-3 pt-2.5 border-t border-[#795548]/10 flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em] text-[#795548]/80 font-medium">
        <span>{item.category}</span>
        {item.available && !displayPrice && (
          <span className="normal-case tracking-normal text-xs text-[#75665D]">
            Ask in-store for price
          </span>
        )}
      </div>
    </motion.article>
  )
}
