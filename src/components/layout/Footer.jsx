import { Link } from 'react-router-dom'
import { ArrowUp, Mail, MapPin, Phone, Clock } from 'lucide-react'
import { businessData } from '../../data/businessData'
import logoImg from '../../assets/logo/logo.png'
import { useMotion } from '../../context/MotionContext'

export function Footer() {
  const { lenis } = useMotion()
  const currentYear = new Date().getFullYear()

  const handleBackToTop = () => {
    if (lenis) {
      lenis.scrollTo(0)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-[#38241C] text-[#FFF8EE] pt-16 pb-24 md:pb-10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#FFF8EE]/12">
          {/* Column 1 — Branding */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              to="/"
              className="inline-block bg-[#FFF8EE] rounded-2xl px-4 py-2.5 shadow-sm"
              aria-label={businessData.name}
            >
              <img
                src={logoImg}
                alt={businessData.name}
                className="h-11 w-auto object-contain"
              />
            </Link>

            <p className="text-sm text-[#E8D8C3]/90 leading-relaxed max-w-sm">
              The Cornish Kitchen brings together traditional bakery favourites, freshly prepared
              meals, quality coffee and friendly service in Moonta Bay, South Australia.
            </p>

            <p className="font-script text-2xl text-[#C49152]">{businessData.tagline}</p>

            {businessData.socialLinks.length > 0 && (
              <div className="flex items-center gap-3 pt-1">
                {businessData.socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs uppercase tracking-wider px-3 py-1.5 rounded-full border border-[#FFF8EE]/25 hover:border-[#C49152] hover:text-[#C49152] transition-colors"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Column 2 — Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-lg text-[#FFF8EE]">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-[#E8D8C3]/85">
              {[
                { label: 'Home', to: '/' },
                { label: 'Our Menu', to: '/menu' },
                { label: 'About Us', to: '/about' },
                { label: 'Services', to: '/services' },
                { label: 'Gallery', to: '/gallery' },
                { label: 'Find Us', to: '/find-us' },
                { label: 'Contact Us', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-[#C49152] transition-colors inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Explore Our Menu */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-lg text-[#FFF8EE]">Explore Our Menu</h3>
            <ul className="space-y-2.5 text-sm text-[#E8D8C3]/85">
              {[
                { label: 'Pies', to: '/menu?category=Pies' },
                { label: 'Sausage Rolls', to: '/menu?category=Sausage Rolls' },
                { label: 'Pasties', to: '/menu?category=Pasties' },
                { label: 'Breakfast', to: '/menu/breakfast' },
                { label: 'Sandwiches & Lunch', to: '/menu/lunch' },
                { label: 'Coffee & Beverages', to: '/menu/drinks' },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="hover:text-[#C49152] transition-colors inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-lg text-[#FFF8EE]">Visit &amp; Contact</h3>
            <ul className="space-y-3 text-sm text-[#E8D8C3]/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C49152] shrink-0 mt-1" aria-hidden="true" />
                <span>{businessData.address.full}</span>
              </li>
              <li>
                <a
                  href={businessData.contact.phoneHref}
                  className="flex items-center gap-2.5 hover:text-[#C49152] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#C49152] shrink-0" aria-hidden="true" />
                  <span>{businessData.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={businessData.contact.emailHref}
                  className="flex items-center gap-2.5 hover:text-[#C49152] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#C49152] shrink-0" aria-hidden="true" />
                  <span>{businessData.contact.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 pt-1">
                <Clock className="w-4 h-4 text-[#C49152] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {businessData.openingHours.confirmed ? (
                    businessData.openingHours.schedule.map((slot) => (
                      <span key={slot.days} className="block">
                        {slot.days}: {slot.hours}
                      </span>
                    ))
                  ) : (
                    <span className="italic text-[#E8D8C3]/80">
                      {businessData.openingHours.placeholderMessage}
                    </span>
                  )}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E8D8C3]/75">
          <p>
            &copy; {currentYear} {businessData.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link to="/privacy-policy" className="hover:text-[#FFF8EE] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-[#FFF8EE] transition-colors">
              Terms &amp; Conditions
            </Link>
            <button
              type="button"
              onClick={handleBackToTop}
              className="inline-flex items-center gap-1.5 text-[#C49152] hover:text-[#FFF8EE] transition-colors font-medium"
              aria-label="Back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
