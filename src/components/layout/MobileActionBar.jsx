import { Link } from 'react-router-dom'
import { MapPin, Phone, UtensilsCrossed } from 'lucide-react'
import { businessData } from '../../data/businessData'

export function MobileActionBar() {
  return (
    <div
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#38241C]/95 backdrop-blur-md border-t border-[#C49152]/30 pb-safe"
      role="navigation"
      aria-label="Quick mobile actions"
    >
      <div className="grid grid-cols-3 divide-x divide-[#FFF8EE]/15">
        <a
          href={businessData.contact.phoneHref}
          className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-medium text-[#FFF8EE] active:bg-white/10"
        >
          <Phone className="w-3.5 h-3.5 text-[#C49152]" aria-hidden="true" />
          <span>Call Us</span>
        </a>

        <Link
          to="/menu"
          className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-medium text-[#FFF8EE] active:bg-white/10"
        >
          <UtensilsCrossed className="w-3.5 h-3.5 text-[#C49152]" aria-hidden="true" />
          <span>View Menu</span>
        </Link>

        <a
          href={businessData.maps.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-medium text-[#FFF8EE] active:bg-white/10"
        >
          <MapPin className="w-3.5 h-3.5 text-[#C49152]" aria-hidden="true" />
          <span>Directions</span>
        </a>
      </div>
    </div>
  )
}
