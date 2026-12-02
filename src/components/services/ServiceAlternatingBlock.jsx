import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { ResponsiveImage } from '../common/ResponsiveImage'
import { ScrollReveal } from '../animations/ScrollReveal'
import { ActionButton } from '../common/Button'

export function ServiceAlternatingBlock({ service, reversed = false }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
      <ScrollReveal
        variant="clip-reveal"
        className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}
      >
        <div className="rounded-[2rem] overflow-hidden shadow-xl aspect-[4/3] bg-[#E8D8C3]">
          <ResponsiveImage
            imageKey={service.imageKey}
            alt={service.title}
            className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
          />
        </div>
      </ScrollReveal>

      <ScrollReveal
        variant="fade-up"
        className={`lg:col-span-6 space-y-5 ${reversed ? 'lg:order-1' : ''}`}
      >
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C49152]">
          Service {service.number}
        </span>
        <h2 className="font-display heading-lg text-[#30241E]">{service.title}</h2>
        <p className="text-[#75665D] text-base sm:text-lg leading-relaxed">
          {service.heroIntro}
        </p>

        <ul className="space-y-2.5 pt-1">
          {service.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-[#30241E]">
              <CheckCircle2 className="w-4 h-4 text-[#795548] shrink-0 mt-1" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="pt-3 flex flex-wrap items-center gap-4">
          <ActionButton to={service.menuLink} variant="primary">
            {service.ctaLabel}
          </ActionButton>
          <Link
            to={`/services/${service.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#795548] hover:text-[#38241C] underline underline-offset-4"
          >
            <span>Service Details</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </ScrollReveal>
    </div>
  )
}
