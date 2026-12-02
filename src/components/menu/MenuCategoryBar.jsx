import { motion } from 'framer-motion'

export function MenuCategoryBar({ categories, activeCategory, onSelectCategory }) {
  return (
    <div className="sticky top-[62px] sm:top-[68px] z-30 bg-[#FFF8EE]/95 backdrop-blur-md border-y border-[#795548]/15 py-3.5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5"
          role="tablist"
          aria-label="Menu categories"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(category)}
                className={`relative shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                  isActive ? 'text-[#FFF8EE]' : 'text-[#30241E] hover:bg-[#E8D8C3]/60'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeMenuCategoryPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#38241C] shadow-xs"
                    aria-hidden="true"
                  />
                )}
                {!isActive && (
                  <span
                    className="absolute inset-0 rounded-full bg-[#E8D8C3]/55 -z-10"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
