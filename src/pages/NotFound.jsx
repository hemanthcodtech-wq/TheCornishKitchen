import { PageTransition } from '../components/animations/PageTransition'
import { SEO } from '../components/common/SEO'
import { ActionButton } from '../components/common/Button'
import { WheatIllustration } from '../components/animations/WheatIllustration'

export default function NotFound() {
  return (
    <PageTransition>
      <SEO
        title="Page Not Found | The Cornish Kitchen"
        description="The page you are looking for could not be found on The Cornish Kitchen website."
        path="/404"
      />

      <section className="min-h-[80vh] bg-[#FFF8EE] paper-texture pt-36 pb-24 flex items-center justify-center px-4">
        <div className="max-w-xl text-center space-y-6">
          <div className="flex justify-center">
            <WheatIllustration className="w-8 h-12 text-[#C49152]" />
          </div>
          <p className="text-xs uppercase tracking-[0.24em] text-[#795548] font-semibold">
            404 · Page Not Found
          </p>
          <h1 className="font-display heading-xl text-[#30241E]">
            Fresh Out of the Oven, Just Not Here
          </h1>
          <p className="text-[#75665D] leading-relaxed">
            The page you&apos;re looking for may have moved or doesn&apos;t exist. Head back to our
            homepage or browse our menu to find something delicious.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <ActionButton to="/" variant="primary">
              Back to Home
            </ActionButton>
            <ActionButton to="/menu" variant="outline">
              Explore Our Menu
            </ActionButton>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
