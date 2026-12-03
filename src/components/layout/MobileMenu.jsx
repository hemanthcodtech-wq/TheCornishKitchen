import { useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { MapPin, Phone, ArrowRight, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { businessData } from '../../data/businessData'
import { servicesData } from '../../data/servicesData'
import logoImg from '../../assets/logo/logo.png'

const menuSubLinks = [
  { label: 'Full Menu', to: '/menu' },
  { label: 'Bakery Menu', to: '/menu/bakery' },
  { label: 'Café Menu', to: '/menu/cafe' },
  { label: 'Breakfast', to: '/menu/breakfast' },
  { label: 'Sandwiches & Lunch', to: '/menu/lunch' },
  { label: 'Coffee & Drinks', to: '/menu/drinks' },
]

export function MobileMenu({ isOpen, onClose }) {
  const [openAccordion, setOpenAccordion] = useState(null)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isOpen) onClose()
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="mobile-nav-overlay"
          initial={{ opacity: 0, y: '-4%' }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: '-4%' }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 bg-[#FFF8EE] paper-texture flex flex-col justify-between pt-24 pb-24 px-6 overflow-y-auto lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <div className="max-w-lg mx-auto w-full space-y-2">
            <div className="pb-4 mb-4 border-b border-[#795548]/15 flex items-center justify-between">
              <img src={logoImg} alt={businessData.name} className="h-10 w-auto object-contain" />
              <span className="text-xs uppercase tracking-[0.18em] text-[#75665D]">
                Moonta Bay, SA
              </span>
            </div>

            <nav aria-label="Mobile primary navigation" className="divide-y divide-[#795548]/12">
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 }}
              >
                <NavLink
                  to="/"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `block py-3.5 font-display text-2xl ${
                      isActive ? 'text-[#795548]' : 'text-[#30241E]'
                    }`
                  }
                >
                  Home
                </NavLink>
              </motion.div>

              {/* Our Menu Accordion */}
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="py-3.5"
              >
                <button
                  type="button"
                  onClick={() => setOpenAccordion(openAccordion === 'menu' ? null : 'menu')}
                  aria-expanded={openAccordion === 'menu'}
                  className="w-full flex items-center justify-between font-display text-2xl text-[#30241E]"
                >
                  <span>Our Menu</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#795548] transition-transform duration-200 ${
                      openAccordion === 'menu' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openAccordion === 'menu' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pl-4 mt-2 space-y-2 border-l border-[#C49152]/50"
                    >
                      {menuSubLinks.map((sub) => (
                        <Link
                          key={sub.to}
                          to={sub.to}
                          onClick={onClose}
                          className="block py-1.5 text-base text-[#75665D] hover:text-[#38241C]"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.14 }}
              >
                <NavLink
                  to="/about"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `block py-3.5 font-display text-2xl ${
                      isActive ? 'text-[#795548]' : 'text-[#30241E]'
                    }`
                  }
                >
                  About Us
                </NavLink>
              </motion.div>

              {/* Services Accordion */}
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.18 }}
                className="py-3.5"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion(openAccordion === 'services' ? null : 'services')
                  }
                  aria-expanded={openAccordion === 'services'}
                  className="w-full flex items-center justify-between font-display text-2xl text-[#30241E]"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#795548] transition-transform duration-200 ${
                      openAccordion === 'services' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openAccordion === 'services' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pl-4 mt-2 space-y-2 border-l border-[#C49152]/50"
                    >
                      <Link
                        to="/services"
                        onClick={onClose}
                        className="block py-1.5 text-base text-[#75665D] hover:text-[#38241C]"
                      >
                        All Services
                      </Link>
                      {servicesData.map((srv) => (
                        <Link
                          key={srv.slug}
                          to={`/services/${srv.slug}`}
                          onClick={onClose}
                          className="block py-1.5 text-base text-[#75665D] hover:text-[#38241C]"
                        >
                          {srv.title}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {[
                { label: 'Gallery', to: '/gallery', delay: 0.22 },
                { label: 'Find Us', to: '/find-us', delay: 0.26 },
                { label: 'Contact', to: '/contact', delay: 0.3 },
              ].map((item) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: item.delay }}
                >
                  <NavLink
                    to={item.to}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `block py-3.5 font-display text-2xl ${
                        isActive ? 'text-[#795548]' : 'text-[#30241E]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="pt-6 space-y-3">
              <Link
                to="/takeaway"
                onClick={onClose}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#38241C] text-[#FFF8EE] py-3.5 px-6 font-medium"
              >
                Order Takeaway <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={businessData.contact.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#795548]/35 bg-[#E8D8C3]/60 text-[#30241E] py-3 px-4 text-sm font-medium"
                >
                  <Phone className="w-4 h-4 text-[#795548]" /> Call Us
                </a>
                <a
                  href={businessData.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#795548]/35 bg-[#E8D8C3]/60 text-[#30241E] py-3 px-4 text-sm font-medium"
                >
                  <MapPin className="w-4 h-4 text-[#795548]" /> Directions
                </a>
              </div>
            </div>
          </div>

          <div className="max-w-lg mx-auto w-full pt-8 text-xs text-[#75665D] space-y-1">
            <p className="font-medium text-[#30241E]">{businessData.address.full}</p>
            <p>{businessData.contact.phoneDisplay} · {businessData.contact.email}</p>
            <p className="italic">{businessData.openingHours.placeholderMessage}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
