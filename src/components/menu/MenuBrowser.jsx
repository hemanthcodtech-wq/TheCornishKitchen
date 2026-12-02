import { useMemo, useState } from 'react'
import { AlertCircle, Phone, Search, X } from 'lucide-react'
import { menuCategories, menuItems } from '../../data/menuData'
import { businessData } from '../../data/businessData'
import { MenuCard } from './MenuCard'
import { ActionButton } from '../common/Button'

export function MenuBrowser({
  initialCategory = 'All Products',
  allowedCategories = menuCategories,
}) {
  const validInitial = allowedCategories.includes(initialCategory)
    ? initialCategory
    : allowedCategories[0] || 'All Products'

  const [activeCategory, setActiveCategory] = useState(validInitial)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return menuItems.filter((item) => {
      const inAllowed =
        allowedCategories.includes('All Products') ||
        allowedCategories.includes(item.category)
      const matchesCat =
        activeCategory === 'All Products' || item.category === activeCategory
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      return inAllowed && matchesCat && matchesQuery
    })
  }, [activeCategory, searchQuery, allowedCategories])

  return (
    <div className="space-y-8">
      {/* Search + Category Filter Bar */}
      <div className="sticky top-[62px] sm:top-[68px] z-30 bg-[#FFF8EE]/95 backdrop-blur-md py-4 border-y border-[#795548]/15 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0"
            role="tablist"
            aria-label="Menu categories"
          >
            {allowedCategories.map((cat) => {
              const isActive = activeCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#38241C] text-[#FFF8EE]'
                      : 'bg-[#E8D8C3]/65 text-[#30241E] hover:bg-[#E8D8C3]'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-[#75665D] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search menu..."
              aria-label="Search menu items"
              className="w-full pl-10 pr-9 py-2.5 rounded-full bg-[#FFFFFF] border border-[#795548]/20 text-sm text-[#30241E] placeholder:text-[#75665D] focus:border-[#C49152]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#75665D] hover:text-[#30241E]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Notices */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-[#E8D8C3]/55 border border-[#795548]/15 p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-[#795548] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-[#30241E] leading-relaxed">
            <strong>Food Allergy Notice:</strong> {businessData.allergyNotice}
          </p>
        </div>

        <div className="rounded-2xl bg-[#E8D8C3]/35 border border-[#795548]/15 p-4 flex items-start gap-3">
          <Phone className="w-5 h-5 text-[#795548] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-[#75665D] leading-relaxed">
            Please call{' '}
            <a
              href={businessData.contact.phoneHref}
              className="font-semibold text-[#38241C] underline"
            >
              {businessData.contact.phoneDisplay}
            </a>{' '}
            to confirm current prices and daily counter availability.
          </p>
        </div>
      </div>

      {/* Items Grid */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-14 rounded-3xl bg-[#E8D8C3]/35">
          <p className="font-display text-2xl text-[#30241E]">No matching menu items</p>
          <p className="text-sm text-[#75665D] mt-2">
            Try clearing your search or choosing another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('')
              setActiveCategory(allowedCategories[0] || 'All Products')
            }}
            className="mt-5 px-5 py-2.5 rounded-full bg-[#38241C] text-[#FFF8EE] text-sm font-medium"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {filteredItems.map((item, idx) => (
            <MenuCard key={item.id} item={item} index={idx} />
          ))}
        </div>
      )}

      {/* Bottom Takeaway CTA */}
      <div className="rounded-3xl bg-[#38241C] text-[#FFF8EE] p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl">
            Enquire About Takeaway Availability
          </h2>
          <p className="text-sm sm:text-base text-[#E8D8C3] mt-1">
            Call our Moonta Bay bakery to check what&apos;s ready or discuss your takeaway order.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <ActionButton href={businessData.contact.phoneHref} variant="gold">
            Call {businessData.contact.phoneDisplay}
          </ActionButton>
          <ActionButton to="/takeaway" variant="outlineLight">
            Takeaway Details
          </ActionButton>
        </div>
      </div>
    </div>
  )
}
