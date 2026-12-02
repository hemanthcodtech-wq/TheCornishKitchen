import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { ResponsiveImage } from './ResponsiveImage'

export function PageHero({
  eyebrow,
  title,
  description,
  imageKey = 'heroBakery',
  imageAlt,
  breadcrumbs = [],
}) {
  return (
    <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 bg-[#231510] text-[#FFF8EE] overflow-hidden">
      <div className="absolute inset-0">
        <ResponsiveImage
          imageKey={imageKey}
          alt={imageAlt || title}
          priority
          sizes="100vw"
          className="w-full h-full object-cover opacity-38"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#231510] via-[#231510]/65 to-[#231510]/40"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-2 text-xs text-[#E8D8C3] mb-5"
          >
            <Link to="/" className="hover:text-[#C49152] transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.label} className="inline-flex items-center gap-2">
                <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                {crumb.to && idx < breadcrumbs.length - 1 ? (
                  <Link to={crumb.to} className="hover:text-[#C49152] transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#C49152]">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {eyebrow && (
          <p className="text-xs uppercase tracking-[0.22em] text-[#C49152] font-semibold mb-3">
            {eyebrow}
          </p>
        )}

        <h1 className="font-display heading-xl text-[#FFF8EE]">{title}</h1>

        {description && (
          <p className="mt-4 text-base sm:text-lg text-[#E8D8C3] max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </section>
  )
}
