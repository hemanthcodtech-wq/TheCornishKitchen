import { businessData } from '../../data/businessData'
import { ActionButton } from '../common/Button'
import { ScrollReveal } from '../animations/ScrollReveal'
import { WheatIllustration } from '../animations/WheatIllustration'

export function FinalCtaSection() {
  return (
    <section className="bg-[#FFF8EE] paper-texture py-20 sm:py-28 text-center">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="fade-up" className="space-y-6">
          <div className="flex justify-center">
            <WheatIllustration className="w-8 h-12 text-[#C49152]" />
          </div>
          <h2 className="font-display heading-xl text-[#30241E]">
            Something Delicious Is Waiting for You
          </h2>
          <p className="text-base sm:text-lg text-[#75665D] max-w-xl mx-auto leading-relaxed">
            Drop in for your favourite bakery treats, freshly prepared meals and quality coffee.
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <ActionButton to="/menu" variant="primary" size="lg">
              Explore Our Menu
            </ActionButton>
            <ActionButton
              href={businessData.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="lg"
            >
              Get Directions
            </ActionButton>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
