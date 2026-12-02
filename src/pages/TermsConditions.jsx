import { PageTransition } from '../components/animations/PageTransition'
import { SEO } from '../components/common/SEO'
import { PageHero } from '../components/common/PageHero'
import { businessData } from '../data/businessData'

export default function TermsConditions() {
  return (
    <PageTransition>
      <SEO
        title="Terms & Conditions | The Cornish Kitchen"
        description="Draft website terms and conditions for The Cornish Kitchen in Moonta Bay, South Australia."
        path="/terms-and-conditions"
      />

      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description="Draft website terms and conditions for The Cornish Kitchen, subject to client review and approval."
        imageKey="bakeryStorefront"
        breadcrumbs={[{ label: 'Terms & Conditions' }]}
      />

      <section className="bg-[#FFF8EE] py-16 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-[#30241E] leading-relaxed">
          <p className="text-xs uppercase tracking-wider text-[#795548] font-semibold bg-[#E8D8C3]/60 inline-block px-3 py-1 rounded-full">
            Draft Terms — Subject to Client Approval
          </p>

          <h2 className="font-display text-2xl pt-2">1. Website Use</h2>
          <p className="text-[#75665D]">
            This website provides general information about {businessData.name}, located at{' '}
            {businessData.address.full}. By accessing this site, you agree to use it for lawful
            purposes only.
          </p>

          <h2 className="font-display text-2xl pt-2">2. Menu, Pricing &amp; Availability</h2>
          <p className="text-[#75665D]">
            Menu items displayed online are subject to seasonal changes, daily preparation and
            in-store availability. Please contact our team on {businessData.contact.phoneDisplay} to
            confirm current availability and pricing.
          </p>

          <h2 className="font-display text-2xl pt-2">3. Allergens &amp; Dietary Requirements</h2>
          <p className="text-[#75665D]">
            {businessData.allergyNotice} While care is taken during preparation, our kitchen handles
            common bakery ingredients such as wheat, gluten, dairy and eggs.
          </p>

          <h2 className="font-display text-2xl pt-2">4. Takeaway Enquiries</h2>
          <p className="text-[#75665D]">
            Takeaway enquiries are handled by phone or in person and are subject to confirmation
            by our bakery staff. No online payments or delivery services are offered through this
            website.
          </p>

          <h2 className="font-display text-2xl pt-2">5. Governing Law</h2>
          <p className="text-[#75665D]">
            These terms are governed by the laws of South Australia, Australia.
          </p>
        </div>
      </section>
    </PageTransition>
  )
}
