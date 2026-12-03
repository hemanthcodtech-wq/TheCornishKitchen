import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Phone } from 'lucide-react'
import { businessData } from '../../data/businessData'
import { servicesData } from '../../data/servicesData'
import logoImg from '../../assets/logo/logo.png'
import { MobileMenu } from './MobileMenu'

const menuDropdownLinks = [
  { label: 'All Menu', to: '/menu' },
  { label: 'Bakery Menu', to: '/menu/bakery' },
  { label: 'Café Menu', to: '/menu/cafe' },
  { label: 'Breakfast', to: '/menu/breakfast' },
  { label: 'Sandwiches & Lunch', to: '/menu/lunch' },
  { label: 'Coffee & Drinks', to: '/menu/drinks' },
]

export function Header() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)

  useEffect(() => {
    setMobileOpen(false)
    setOpenDropdown(null)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isTransparent = isHome && !scrolled && !mobileOpen

  const linkClass = ({ isActive }) =>
    `nav-underline text-sm font-medium tracking-wide transition-colors ${
      isTransparent
        ? 'text-[#FFF8EE] hover:text-[#E8D8C3]'
        : isActive
          ? 'text-[#795548]'
          : 'text-[#30241E] hover:text-[#795548]'
    }`

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isTransparent
            ? 'bg-gradient-to-b from-[#231510]/70 via-[#231510]/35 to-transparent py-4'
            : 'bg-[#FFF8EE]/95 backdrop-blur-md border-b border-[#795548]/15 shadow-xs py-2.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to="/"
            className={`shrink-0 inline-flex items-center rounded-xl transition-all duration-300 ${
              isTransparent
                ? 'bg-[#FFF8EE]/92 px-3 py-1.5 shadow-sm'
                : 'px-1 py-0.5'
            }`}
            aria-label={`${businessData.name} — Home`}
          >
            <img
              src={logoImg}
              alt={businessData.name}
              className="h-9 sm:h-11 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-7"
          >
            <NavLink
              to="/"
              end
              className={linkClass}
              data-active={pathname === '/'}
            >
              Home
            </NavLink>

            {/* Our Menu Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('menu')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <NavLink
                to="/menu"
                className={({ isActive }) =>
                  `${linkClass({ isActive })} inline-flex items-center gap-1`
                }
                data-active={pathname.startsWith('/menu')}
                aria-expanded={openDropdown === 'menu'}
              >
                <span>Our Menu</span>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </NavLink>

              {openDropdown === 'menu' && (
                <div className="absolute left-0 top-full pt-3 w-56">
                  <div className="rounded-2xl bg-[#FFF8EE] border border-[#795548]/15 shadow-xl p-2">
                    {menuDropdownLinks.map((item) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.to === '/menu'}
                        className={({ isActive }) =>
                          `block px-3.5 py-2.5 rounded-xl text-sm transition-colors ${
                            isActive
                              ? 'bg-[#E8D8C3]/70 text-[#38241C] font-medium'
                              : 'text-[#30241E] hover:bg-[#E8D8C3]/50'
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <NavLink
              to="/about"
              className={linkClass}
              data-active={pathname === '/about'}
            >
              About Us
            </NavLink>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('services')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <NavLink
                to="/services"
                className={({ isActive }) =>
                  `${linkClass({ isActive })} inline-flex items-center gap-1`
                }
                data-active={pathname.startsWith('/services')}
                aria-expanded={openDropdown === 'services'}
              >
                <span>Services</span>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </NavLink>

              {openDropdown === 'services' && (
                <div className="absolute left-0 top-full pt-3 w-64">
                  <div className="rounded-2xl bg-[#FFF8EE] border border-[#795548]/15 shadow-xl p-2">
                    <NavLink
                      to="/services"
                      end
                      className={({ isActive }) =>
                        `block px-3.5 py-2.5 rounded-xl text-sm transition-colors ${
                          isActive
                            ? 'bg-[#E8D8C3]/70 text-[#38241C] font-medium'
                            : 'text-[#30241E] hover:bg-[#E8D8C3]/50'
                        }`
                      }
                    >
                      All Services Overview
                    </NavLink>
                    {servicesData.map((srv) => (
                      <NavLink
                        key={srv.slug}
                        to={`/services/${srv.slug}`}
                        className={({ isActive }) =>
                          `block px-3.5 py-2.5 rounded-xl text-sm transition-colors ${
                            isActive
                              ? 'bg-[#E8D8C3]/70 text-[#38241C] font-medium'
                              : 'text-[#30241E] hover:bg-[#E8D8C3]/50'
                          }`
                        }
                      >
                        {srv.title}
                      </NavLink>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <NavLink
              to="/gallery"
              className={linkClass}
              data-active={pathname === '/gallery'}
            >
              Gallery
            </NavLink>

            <NavLink
              to="/find-us"
              className={linkClass}
              data-active={pathname === '/find-us'}
            >
              Find Us
            </NavLink>

            <NavLink
              to="/contact"
              className={linkClass}
              data-active={pathname === '/contact'}
            >
              Contact
            </NavLink>
          </nav>

          {/* Desktop Right CTAs */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href={businessData.contact.phoneHref}
              className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors px-3 py-2 rounded-full ${
                isTransparent
                  ? 'text-[#FFF8EE] hover:bg-white/10'
                  : 'text-[#795548] hover:bg-[#E8D8C3]/60'
              }`}
              aria-label={`Call The Cornish Kitchen on ${businessData.contact.phoneDisplay}`}
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden xl:inline">{businessData.contact.phoneDisplay}</span>
              <span className="xl:hidden">Call</span>
            </a>

            <Link
              to="/takeaway"
              className={`inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                isTransparent
                  ? 'bg-[#C49152] text-[#38241C] hover:bg-[#FFF8EE]'
                  : 'bg-[#38241C] text-[#FFF8EE] hover:bg-[#795548]'
              }`}
            >
              Order Takeaway
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={businessData.contact.phoneHref}
              aria-label={`Call ${businessData.contact.phoneDisplay}`}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                isTransparent
                  ? 'bg-[#FFF8EE]/90 text-[#38241C]'
                  : 'bg-[#E8D8C3]/80 text-[#38241C]'
              }`}
            >
              <Phone className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`relative z-[60] w-11 h-11 rounded-full flex flex-col items-center justify-center gap-1.5 transition-colors ${
                isTransparent && !mobileOpen
                  ? 'bg-[#38241C]/80 text-[#FFF8EE]'
                  : 'bg-[#E8D8C3] text-[#38241C]'
              }`}
            >
              <span
                className={`block w-5 h-[1.8px] bg-current transition-all duration-300 ${
                  mobileOpen ? 'rotate-45 translate-y-[3.8px]' : ''
                }`}
              />
              <span
                className={`block w-5 h-[1.8px] bg-current transition-all duration-300 ${
                  mobileOpen ? '-rotate-45 -translate-y-[3.8px]' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
