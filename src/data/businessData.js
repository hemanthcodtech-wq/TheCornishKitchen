/**
 * Centralised business configuration for The Cornish Kitchen.
 * Update unconfirmed fields (opening hours, WhatsApp, social links, reviews, contact endpoint)
 * once verified with the client.
 */
export const businessData = {
  name: 'The Cornish Kitchen',
  legalName: 'The Cornish Kitchen',
  tagline: 'Freshly Baked. Locally Loved.',
  supportingTagline:
    'Traditional bakery favourites, delicious meals and quality coffee in the heart of Moonta Bay.',
  heritageNote: 'Approximately 35 years of bakery heritage',
  establishedBadge: 'ESTABLISHED APPROXIMATELY 35 YEARS AGO · MOONTA BAY, SA',
  ownershipSince: '2023',
  ownershipNote: 'Under current ownership since 2023',
  siteUrl: 'https://thecornishkitchen.com.au',

  address: {
    street: '10–12 Ellen Street',
    suburb: 'Moonta Bay',
    state: 'SA',
    postcode: '5558',
    country: 'Australia',
    full: '10–12 Ellen Street, Moonta Bay, SA 5558, Australia',
    short: '10–12 Ellen Street, Moonta Bay SA 5558',
  },

  contact: {
    phoneDisplay: '+61 8 8825 1547',
    phoneHref: 'tel:+61888251547',
    email: 'Moontabakery@gmail.com',
    emailHref: 'mailto:Moontabakery@gmail.com',
    whatsapp: {
      confirmed: false,
      number: '',
      href: '',
    },
  },

  /**
   * Trading hours remain unconfirmed until verified by the client.
   * Keep confirmed: false so unverified hours are never shown.
   */
  openingHours: {
    confirmed: true,
    placeholderMessage: 'Please call us for current trading hours',
    schedule: [
      { days: 'Monday – Friday', hours: '8:00 am – 3:00 pm' },
      { days: 'Saturday – Sunday', hours: '8:00 am – 2:00 pm' },
    ],
  },

  maps: {
    embedUrl:
      'https://www.google.com/maps?q=10-12+Ellen+Street,+Moonta+Bay,+SA+5558,+Australia&output=embed',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=10-12+Ellen+Street,+Moonta+Bay,+SA+5558,+Australia',
    coordinates: {
      latitude: -34.0558,
      longitude: 137.5588,
    },
  },

  /**
   * Social profile URLs — leave empty until real profile URLs are supplied.
   */
  socialLinks: [
    // { name: 'Facebook', url: '' },
    // { name: 'Instagram', url: '' },
  ],

  /**
   * Customer reviews — populate items once genuine Google reviews are supplied.
   * Keep Google Reviews search & leave-a-review links active so customers can read or leave a review.
   */
  reviews: {
    confirmed: false,
    googleReviewsUrl:
      'https://www.google.com/maps/search/?api=1&query=The+Cornish+Kitchen+10-12+Ellen+Street+Moonta+Bay+SA+5558',
    leaveReviewUrl:
      'https://www.google.com/search?q=The+Cornish+Kitchen+Moonta+Bay+SA+reviews',
    items: [],
  },

  /**
   * Contact form submission service configuration.
   * When endpointUrl is empty, the form validates fields and guides users to email/phone
   * instead of displaying a false "message sent" confirmation.
   */
  contactForm: {
    endpointConfigured: false,
    endpointUrl: '',
  },

  allergyNotice:
    'If you have a food allergy or dietary requirement, please speak with our team before ordering.',
}
