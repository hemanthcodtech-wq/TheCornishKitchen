import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { servicesData } from '../../data/servicesData'
import { ScrollReveal } from '../animations/ScrollReveal'
import { ResponsiveImage } from '../common/ResponsiveImage'

export function ServicesPreviewSection() {
  return (
    <section className="bg-[#FFF8EE] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[#795548] font-semibold mb-3">
              Our Services
            </p>
            <h2 className="font-display heading-lg text-[#30241E]">
              Made for Every Moment of Your Day
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#38241C] hover:text-[#795548] underline decoration-[#C49152] underline-offset-4 transition-colors"
          >
            <span>Explore All Services</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
          {servicesData.map((service, index) => (
            <ScrollReveal key={service.slug} delay={index * 0.08} variant="fade-up">
              <Link
                to={`/services/${service.slug}`}
                className="group grid grid-cols-1 sm:grid-cols-12 bg-[#E8D8C3]/45 hover:bg-[#E8D8C3]/85 rounded-3xl overflow-hidden border border-[#795548]/12 hover:border-[#C49152]/50 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-500 h-full"
              >
                <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto overflow-hidden">
                  <ResponsiveImage
                    imageKey={service.imageKey}
                    alt={`${service.title} at The Cornish Kitchen`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <span className="font-script text-2xl text-[#C49152]">{service.number}</span>
                    <h3 className="font-display text-2xl text-[#30241E] mt-1 group-hover:text-[#795548] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#75665D] leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#38241C]">
                    <span>View Service Details</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
