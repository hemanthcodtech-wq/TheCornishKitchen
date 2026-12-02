import { PageTransition } from '../components/animations/PageTransition'
import { SEO } from '../components/common/SEO'
import { PageHero } from '../components/common/PageHero'
import { businessData } from '../data/businessData'

export default function PrivacyPolicy() {
  return (
    <PageTransition>
      <SEO
        title="Privacy Policy | The Cornish Kitchen"
        description="Draft privacy policy for The Cornish Kitchen in Moonta Bay, South Australia."
        path="/privacy-policy"
      />

      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Draft website privacy policy for The Cornish Kitchen, subject to client review and approval."
        imageKey="bakeryStorefront"
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />

      <section className="bg-[#FFF8EE] py-16 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-[#30241E] leading-relaxed">
          <p className="text-xs uppercase tracking-wider text-[#795548] font-semibold bg-[#E8D8C3]/60 inline-block px-3 py-1 rounded-full">
            Draft Policy — Subject to Client Approval
          </p>

          <h2 className="font-display text-2xl pt-2">1. Overview</h2>
          <p className="text-[#75665D]">
            {businessData.name} ({businessData.address.full}) respects your privacy and handles
            personal information in line with the Australian Privacy Principles under the Privacy
            Act 1988 (Cth) where applicable.
          </p>

          <h2 className="font-display text-2xl pt-2">2. Information We Collect</h2>
          <p className="text-[#75665D]">
            When you contact us by phone, email or via an enquiry form, we may collect your name,
            email address, phone number and the details of your enquiry so our team can respond.
          </p>

          <h2 className="font-display text-2xl pt-2">3. How We Use Information</h2>
          <p className="text-[#75665D]">
            Your details are used solely to answer menu, dietary, takeaway or general enquiries
            and to improve customer service at {businessData.name}. We do not sell or rent your
            personal information to third parties.
          </p>

          <h2 className="font-display text-2xl pt-2">4. Embedded Maps &amp; External Links</h2>
          <p className="text-[#75665D]">
            Our website includes Google Maps embeds and links to directions. Interacting with
            embedded third-party services is subject to Google&apos;s own privacy policies.
          </p>

          <h2 className="font-display text-2xl pt-2">5. Contact Us</h2>
          <p className="text-[#75665D]">
            For privacy questions or to request access or correction to your details, please email{' '}
            <a href={businessData.contact.emailHref} className="underline text-[#795548]">
              {businessData.contact.email}
            </a>{' '}
            or call{' '}
            <a href={businessData.contact.phoneHref} className="underline text-[#795548]">
              {businessData.contact.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </section>
    </PageTransition>
  )
}
