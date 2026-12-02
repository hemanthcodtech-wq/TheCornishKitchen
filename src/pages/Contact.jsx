import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { AlertTriangle, CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react'
import { PageTransition } from '../components/animations/PageTransition'
import { SEO } from '../components/common/SEO'
import { PageHero } from '../components/common/PageHero'
import { FaqAccordion } from '../components/common/FaqAccordion'
import { businessData } from '../data/businessData'
import { faqData } from '../data/faqData'

const enquiryTypes = [
  'General Enquiry',
  'Menu Information',
  'Takeaway Enquiry',
  'Dietary Requirements',
  'Customer Feedback',
  'Other',
]

export default function Contact() {
  const [submitState, setSubmitState] = useState({ status: 'idle', payload: null })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      enquiryType: 'General Enquiry',
      subject: '',
      message: '',
      consent: false,
    },
  })

  const onSubmit = async (data) => {
    if (!businessData.contactForm.endpointConfigured || !businessData.contactForm.endpointUrl) {
      setSubmitState({ status: 'unconfigured', payload: data })
      return
    }

    try {
      const response = await fetch(businessData.contactForm.endpointUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!response.ok) {
        throw new Error('Unable to send enquiry')
      }
      setSubmitState({ status: 'sent', payload: data })
      reset()
    } catch {
      setSubmitState({ status: 'error', payload: data })
    }
  }

  const buildMailtoHref = (payload) => {
    if (!payload) return businessData.contact.emailHref
    const subject = encodeURIComponent(`[${payload.enquiryType}] ${payload.subject}`)
    const body = encodeURIComponent(
      `Name: ${payload.fullName}\nEmail: ${payload.email}\nPhone: ${
        payload.phone || 'Not provided'
      }\nEnquiry Type: ${payload.enquiryType}\n\nMessage:\n${payload.message}`
    )
    return `mailto:${businessData.contact.email}?subject=${subject}&body=${body}`
  }

  return (
    <PageTransition>
      <SEO
        title="Contact Us | The Cornish Kitchen — Moonta Bay Bakery & Café"
        description="Contact The Cornish Kitchen in Moonta Bay on +61 8 8825 1547 or Moontabakery@gmail.com for menu, dietary or takeaway enquiries."
        path="/contact"
      />

      <PageHero
        eyebrow="Contact Us"
        title="We'd Love to Hear From You"
        description="Have a question about our menu, takeaway options or visiting The Cornish Kitchen? Get in touch with our friendly team."
        imageKey="cafeInterior"
        imageAlt="The Cornish Kitchen bakery counter in Moonta Bay"
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="bg-[#FFF8EE] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Contact Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href={businessData.contact.phoneHref}
              className="group rounded-3xl bg-[#E8D8C3]/50 hover:bg-[#E8D8C3]/80 border border-[#795548]/15 p-7 transition-colors"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#38241C] text-[#C49152] flex items-center justify-center mb-4">
                <Phone className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl text-[#30241E]">Call Us</h2>
              <p className="mt-1.5 text-sm text-[#795548] font-medium group-hover:underline">
                {businessData.contact.phoneDisplay}
              </p>
            </a>

            <a
              href={businessData.contact.emailHref}
              className="group rounded-3xl bg-[#E8D8C3]/50 hover:bg-[#E8D8C3]/80 border border-[#795548]/15 p-7 transition-colors"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#38241C] text-[#C49152] flex items-center justify-center mb-4">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl text-[#30241E]">Email Us</h2>
              <p className="mt-1.5 text-sm text-[#795548] font-medium break-all group-hover:underline">
                {businessData.contact.email}
              </p>
            </a>

            <a
              href={businessData.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-3xl bg-[#E8D8C3]/50 hover:bg-[#E8D8C3]/80 border border-[#795548]/15 p-7 transition-colors"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#38241C] text-[#C49152] flex items-center justify-center mb-4">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl text-[#30241E]">Visit Us</h2>
              <p className="mt-1.5 text-sm text-[#75665D] group-hover:text-[#30241E]">
                {businessData.address.full}
              </p>
            </a>
          </div>

          {businessData.contact.whatsapp.confirmed && (
            <div className="text-center">
              <a
                href={businessData.contact.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#38241C] text-[#FFF8EE] px-6 py-3 text-sm font-medium"
              >
                Message Us on WhatsApp
              </a>
            </div>
          )}

          {/* Form + Map */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 rounded-[2rem] bg-[#FFFFFF] border border-[#795548]/15 p-7 sm:p-10 shadow-sm">
              <h2 className="font-display text-2xl sm:text-3xl text-[#30241E]">
                Send an Enquiry
              </h2>
              <p className="text-sm text-[#75665D] mt-1.5 mb-7">
                Fill in your details below and our team will be happy to assist.
              </p>

              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-medium text-[#30241E] mb-1.5"
                    >
                      Full Name <span className="text-[#795548]">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                      {...register('fullName', {
                        required: 'Please enter your full name.',
                        minLength: { value: 2, message: 'Name must be at least 2 characters.' },
                      })}
                      className="w-full rounded-xl border border-[#795548]/25 bg-[#FFF8EE]/50 px-4 py-3 text-sm text-[#30241E] focus:border-[#C49152]"
                      placeholder="Your name"
                    />
                    {errors.fullName && (
                      <p id="fullName-error" role="alert" className="mt-1.5 text-xs text-red-700">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-[#30241E] mb-1.5"
                    >
                      Email Address <span className="text-[#795548]">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      {...register('email', {
                        required: 'Please enter your email address.',
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: 'Please enter a valid email address.',
                        },
                      })}
                      className="w-full rounded-xl border border-[#795548]/25 bg-[#FFF8EE]/50 px-4 py-3 text-sm text-[#30241E] focus:border-[#C49152]"
                      placeholder="you@example.com"
                    />
                    {errors.email && (
                      <p id="email-error" role="alert" className="mt-1.5 text-xs text-red-700">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-[#30241E] mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      {...register('phone')}
                      className="w-full rounded-xl border border-[#795548]/25 bg-[#FFF8EE]/50 px-4 py-3 text-sm text-[#30241E] focus:border-[#C49152]"
                      placeholder="Optional"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiryType"
                      className="block text-sm font-medium text-[#30241E] mb-1.5"
                    >
                      Enquiry Type <span className="text-[#795548]">*</span>
                    </label>
                    <select
                      id="enquiryType"
                      {...register('enquiryType', { required: true })}
                      className="w-full rounded-xl border border-[#795548]/25 bg-[#FFF8EE]/50 px-4 py-3 text-sm text-[#30241E] focus:border-[#C49152]"
                    >
                      {enquiryTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-[#30241E] mb-1.5"
                  >
                    Subject <span className="text-[#795548]">*</span>
                  </label>
                  <input
                    id="subject"
                    type="text"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'subject-error' : undefined}
                    {...register('subject', {
                      required: 'Please enter a subject.',
                    })}
                    className="w-full rounded-xl border border-[#795548]/25 bg-[#FFF8EE]/50 px-4 py-3 text-sm text-[#30241E] focus:border-[#C49152]"
                    placeholder="How can we help?"
                  />
                  {errors.subject && (
                    <p id="subject-error" role="alert" className="mt-1.5 text-xs text-red-700">
                      {errors.subject.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-[#30241E] mb-1.5"
                  >
                    Message <span className="text-[#795548]">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    {...register('message', {
                      required: 'Please write your message.',
                      minLength: {
                        value: 10,
                        message: 'Please provide at least 10 characters.',
                      },
                    })}
                    className="w-full rounded-xl border border-[#795548]/25 bg-[#FFF8EE]/50 px-4 py-3 text-sm text-[#30241E] focus:border-[#C49152]"
                    placeholder="Tell us about your menu, dietary or takeaway enquiry..."
                  />
                  {errors.message && (
                    <p id="message-error" role="alert" className="mt-1.5 text-xs text-red-700">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="flex items-start gap-3 text-xs sm:text-sm text-[#75665D] cursor-pointer">
                    <input
                      type="checkbox"
                      aria-invalid={Boolean(errors.consent)}
                      {...register('consent', {
                        required: 'Please confirm your privacy consent before submitting.',
                      })}
                      className="mt-1 rounded border-[#795548]/40 text-[#38241C]"
                    />
                    <span>
                      I consent to {businessData.name} using these details to respond to my
                      enquiry in accordance with the Privacy Policy.
                    </span>
                  </label>
                  {errors.consent && (
                    <p role="alert" className="mt-1.5 text-xs text-red-700">
                      {errors.consent.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#38241C] hover:bg-[#795548] text-[#FFF8EE] px-7 py-3.5 text-sm font-medium transition-colors disabled:opacity-60"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{isSubmitting ? 'Processing...' : 'Submit Enquiry'}</span>
                </button>

                {/* Honest Submission Feedback */}
                {submitState.status === 'unconfigured' && (
                  <div
                    role="status"
                    className="rounded-2xl bg-[#E8D8C3]/65 border border-[#C49152] p-5 space-y-3"
                  >
                    <div className="flex items-start gap-2.5 text-[#38241C]">
                      <AlertTriangle className="w-5 h-5 text-[#C49152] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-sm">
                          Online Email Service Not Connected Yet
                        </p>
                        <p className="text-xs sm:text-sm text-[#30241E] mt-1">
                          Automated form delivery is pending production email setup. Use the
                          buttons below to send your enquiry directly via your email app or call
                          our bakery.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2.5 pl-7">
                      <a
                        href={buildMailtoHref(submitState.payload)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#38241C] text-[#FFF8EE] px-4 py-2 text-xs font-medium"
                      >
                        <Mail className="w-3.5 h-3.5" /> Open in Email App
                      </a>
                      <a
                        href={businessData.contact.phoneHref}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#795548] text-[#38241C] px-4 py-2 text-xs font-medium"
                      >
                        <Phone className="w-3.5 h-3.5" /> Call {businessData.contact.phoneDisplay}
                      </a>
                    </div>
                  </div>
                )}

                {submitState.status === 'sent' && (
                  <div
                    role="status"
                    className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-2.5 text-emerald-900 text-sm"
                  >
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                    <span>Thank you! Your enquiry has been sent to our team.</span>
                  </div>
                )}

                {submitState.status === 'error' && (
                  <div
                    role="alert"
                    className="rounded-2xl bg-red-50 border border-red-200 p-4 text-red-800 text-sm"
                  >
                    We could not submit your enquiry right now. Please call{' '}
                    {businessData.contact.phoneDisplay} or email {businessData.contact.email}.
                  </div>
                )}
              </form>
            </div>

            {/* Map + Trading Hours */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-[2rem] overflow-hidden shadow-lg border border-[#795548]/15 aspect-[4/3] bg-[#E8D8C3]">
                <iframe
                  title="The Cornish Kitchen Location Map"
                  src={businessData.maps.embedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <div className="rounded-3xl bg-[#E8D8C3]/50 border border-[#795548]/15 p-6 space-y-2">
                <h3 className="font-display text-xl text-[#30241E]">Trading Hours</h3>
                {businessData.openingHours.confirmed ? (
                  businessData.openingHours.schedule.map((slot) => (
                    <p key={slot.days} className="text-sm text-[#75665D]">
                      {slot.days}: {slot.hours}
                    </p>
                  ))
                ) : (
                  <p className="text-sm text-[#75665D] italic">
                    {businessData.openingHours.placeholderMessage}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#E8D8C3]/50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display heading-md text-[#30241E] mb-6">
            Frequently Asked Questions
          </h2>
          <FaqAccordion items={faqData} />
        </div>
      </section>
    </PageTransition>
  )
}
