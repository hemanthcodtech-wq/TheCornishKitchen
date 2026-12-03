import { Helmet } from 'react-helmet-async'
import { businessData } from '../../data/businessData'

export function SEO({
  title,
  description,
  path = '/',
  image,
  type = 'website',
  includeLocalBusinessSchema = false,
}) {
  const fullTitle = title
    ? `${title}`
    : `${businessData.name} | Bakery & Café in Moonta Bay, South Australia`
  const metaDescription =
    description ||
    'Visit The Cornish Kitchen in Moonta Bay for delicious pies, sausage rolls, pasties, breakfast, fresh sandwiches, quality coffee and takeaway food.'
  const canonicalUrl = `${businessData.siteUrl}${path}`

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': ['Bakery', 'CafeOrCoffeeShop', 'LocalBusiness'],
    name: businessData.name,
    description: metaDescription,
    url: businessData.siteUrl,
    telephone: businessData.contact.phoneDisplay,
    email: businessData.contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: businessData.address.street,
      addressLocality: businessData.address.suburb,
      addressRegion: businessData.address.state,
      postalCode: businessData.address.postcode,
      addressCountry: 'AU',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: businessData.maps.coordinates.latitude,
      longitude: businessData.maps.coordinates.longitude,
    },
    servesCuisine: ['Australian Bakery', 'Café', 'Breakfast', 'Sandwiches', 'Takeaway'],
    ...(businessData.openingHours.confirmed
      ? {
          openingHoursSpecification: [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
              opens: '08:00',
              closes: '15:00',
            },
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Saturday', 'Sunday'],
              opens: '08:00',
              closes: '14:00',
            },
          ],
        }
      : {}),
  }

  return (
    <Helmet>
      <html lang="en-AU" />
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:locale" content="en_AU" />
      <meta property="og:site_name" content={businessData.name} />
      {image && <meta property="og:image" content={image} />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      {image && <meta name="twitter:image" content={image} />}

      {includeLocalBusinessSchema && (
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      )}
    </Helmet>
  )
}
