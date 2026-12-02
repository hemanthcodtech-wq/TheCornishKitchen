import { ActionButton } from '../common/Button'
import { ResponsiveImage } from '../common/ResponsiveImage'
import { ScrollReveal } from '../animations/ScrollReveal'

export function BakeryFavouritesSection() {
  return (
    <section className="bg-[#FFF8EE] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Editorial Text */}
          <ScrollReveal variant="fade-right" className="lg:col-span-5 space-y-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#795548] font-semibold">
              Bakery Favourites
            </p>
            <h2 className="font-display heading-lg text-[#30241E]">
              Golden, Flaky &amp; Full of Flavour
            </h2>
            <p className="text-[#75665D] text-base sm:text-lg leading-relaxed">
              Discover comforting bakery favourites that bring together delicious fillings,
              satisfying flavours and golden pastry. Perfect for a quick bite, a relaxed lunch or
              something tasty to take away.
            </p>

            <ul className="space-y-2.5 text-sm text-[#30241E] pt-1">
              <li className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C49152]" />
                <span>Traditional Meat, Steak, Steak &amp; Cheese &amp; Chicken Pies</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C49152]" />
                <span>Signature Cornish, Vegetable &amp; Meat &amp; Vegetable Pasties</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C49152]" />
                <span>Crisp Traditional &amp; Cheese Sausage Rolls</span>
              </li>
            </ul>

            <div className="pt-2">
              <ActionButton to="/menu/bakery" variant="primary">
                Explore Bakery Products
              </ActionButton>
            </div>
          </ScrollReveal>

          {/* Editorial Mosaic */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-4 sm:gap-5 items-center">
            <ScrollReveal variant="clip-reveal" className="col-span-7">
              <div className="rounded-3xl overflow-hidden shadow-lg aspect-[4/5] bg-[#E8D8C3]">
                <ResponsiveImage
                  imageKey="cornishPasty"
                  alt="Traditional golden Cornish pasties crimped by hand"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </ScrollReveal>

            <div className="col-span-5 space-y-4 sm:space-y-5">
              <ScrollReveal variant="fade-left" delay={0.1}>
                <div className="rounded-3xl overflow-hidden shadow-md aspect-square bg-[#E8D8C3]">
                  <ResponsiveImage
                    imageKey="meatPie"
                    alt="Golden Australian meat pie with rich gravy"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </ScrollReveal>
              <ScrollReveal variant="fade-left" delay={0.18}>
                <div className="rounded-3xl overflow-hidden shadow-md aspect-[4/3] bg-[#E8D8C3]">
                  <ResponsiveImage
                    imageKey="sausageRoll"
                    alt="Flaky golden puff pastry sausage rolls"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
