import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react'
import { getImage } from '../../utils/images'

export function Lightbox({ items, activeIndex, onClose, onSelectIndex }) {
  const [zoomed, setZoomed] = useState(false)
  const touchStartX = useRef(null)

  const currentItem = activeIndex !== null ? items[activeIndex] : null

  useEffect(() => {
    setZoomed(false)
  }, [activeIndex])

  useEffect(() => {
    if (activeIndex === null) return undefined

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % items.length)
      }
      if (e.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + items.length) % items.length)
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeIndex, items.length, onClose, onSelectIndex])

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || activeIndex === null) return
    const diff = e.changedTouches[0].clientX - touchStartX.current
    if (diff > 50) {
      onSelectIndex((activeIndex - 1 + items.length) % items.length)
    } else if (diff < -50) {
      onSelectIndex((activeIndex + 1) % items.length)
    }
    touchStartX.current = null
  }

  return (
    <AnimatePresence>
      {currentItem && (
        <motion.div
          key="gallery-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[95] bg-[#1e130f]/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Image gallery viewer: ${currentItem.title}`}
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top toolbar */}
          <div
            className="flex items-center justify-between text-[#FFF8EE]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-sm text-[#E8D8C3]">
              <span className="font-medium text-[#C49152]">{currentItem.category}</span>
              <span className="mx-2 opacity-50">·</span>
              <span>
                {activeIndex + 1} / {items.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-[#FFF8EE] transition-colors"
                aria-label={zoomed ? 'Zoom out image' : 'Zoom in image'}
              >
                {zoomed ? <ZoomOut className="w-5 h-5" /> : <ZoomIn className="w-5 h-5" />}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-[#FFF8EE] transition-colors"
                aria-label="Close gallery lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Image viewer */}
          <div
            className="relative flex-1 flex items-center justify-center my-4 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex - 1 + items.length) % items.length)}
              className="hidden sm:flex absolute left-2 md:left-4 z-10 w-12 h-12 rounded-full bg-[#38241C]/80 hover:bg-[#C49152] text-[#FFF8EE] hover:text-[#38241C] items-center justify-center transition-colors border border-white/15"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <motion.img
              key={currentItem.id}
              src={currentItem.src || getImage(currentItem.imageKey).lg}
              alt={currentItem.alt}
              initial={{ opacity: 0.4, scale: 0.96 }}
              animate={{ opacity: 1, scale: zoomed ? 1.35 : 1 }}
              transition={{ duration: 0.25 }}
              onClick={() => setZoomed((z) => !z)}
              className="max-h-[72vh] max-w-full w-auto object-contain rounded-xl shadow-2xl cursor-zoom-in select-none"
            />

            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex + 1) % items.length)}
              className="hidden sm:flex absolute right-2 md:right-4 z-10 w-12 h-12 rounded-full bg-[#38241C]/80 hover:bg-[#C49152] text-[#FFF8EE] hover:text-[#38241C] items-center justify-center transition-colors border border-white/15"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Caption + mobile controls */}
          <div
            className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h3 className="font-display text-lg sm:text-xl text-[#FFF8EE]">
                {currentItem.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#E8D8C3]/80">{currentItem.alt}</p>
            </div>
            <div className="flex sm:hidden items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex - 1 + items.length) % items.length)}
                className="px-4 py-2 rounded-full bg-white/10 text-[#FFF8EE] text-sm flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" /> Prev
              </button>
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex + 1) % items.length)}
                className="px-4 py-2 rounded-full bg-white/10 text-[#FFF8EE] text-sm flex items-center gap-1"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
