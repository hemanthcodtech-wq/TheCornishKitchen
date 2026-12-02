import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

export function FaqAccordion({ items, className = '' }) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className={`divide-y divide-[#795548]/20 border-y border-[#795548]/20 ${className}`}>
      {items.map((item, index) => {
        const isOpen = openIndex === index
        const panelId = `faq-panel-${item.id || index}`
        const buttonId = `faq-btn-${item.id || index}`

        return (
          <div key={item.id || index} className="py-5 sm:py-6">
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="w-full flex items-start justify-between gap-4 text-left group"
            >
              <span className="font-display text-lg sm:text-xl text-[#30241E] group-hover:text-[#795548] transition-colors">
                {item.question}
              </span>
              <span
                className="shrink-0 w-8 h-8 rounded-full border border-[#795548]/30 flex items-center justify-center text-[#795548] group-hover:bg-[#38241C] group-hover:text-[#FFF8EE] group-hover:border-[#38241C] transition-colors mt-0.5"
                aria-hidden="true"
              >
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pt-3 pr-10 text-[#75665D] leading-relaxed text-base">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
