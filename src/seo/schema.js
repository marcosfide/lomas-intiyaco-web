// Structured data (schema.org) for Google. Used at runtime by <Seo> and baked into
// the HTML at build time by scripts/prerender.mjs.

export function absoluteUrl(baseUrl, path) {
  return new URL(path, baseUrl).toString()
}

// Services that are real amenities (excludes things that are "consultar" or not an amenity).
const NON_AMENITIES = new Set(['pets', 'nature'])

export function buildLocalBusinessSchema(data) {
  return {
    '@context': 'https://schema.org',
    '@type': ['LodgingBusiness', 'LocalBusiness'],
    '@id': `${data.canonicalUrl}#lodging`,
    name: data.name,
    description: data.description,
    url: data.canonicalUrl,
    telephone: data.whatsapp.displayNumber,
    priceRange: data.schema.priceRange,
    image: absoluteUrl(data.canonicalUrl, data.images.openGraph),
    logo: absoluteUrl(data.canonicalUrl, '/apple-touch-icon.png'),
    sameAs: [data.instagram?.url, data.links.googleMaps].filter(Boolean),
    hasMap: data.links.googleMaps,
    address: {
      '@type': 'PostalAddress',
      streetAddress: data.location.street,
      addressLocality: data.location.locality,
      addressRegion: data.location.region,
      addressCountry: data.location.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: data.location.latitude,
      longitude: data.location.longitude,
    },
    areaServed: [data.location.locality, 'La Cumbrecita', 'Villa General Belgrano', 'Valle de Calamuchita'],
    amenityFeature: data.services
      .filter((service) => !NON_AMENITIES.has(service.icon))
      .map((service) => ({
        '@type': 'LocationFeatureSpecification',
        name: service.title,
        value: true,
      })),
    checkinTime: data.schema.checkinTime,
    checkoutTime: data.schema.checkoutTime,
    numberOfRooms: data.cabins.length,
    makesOffer: data.cabins.map((cabin) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Accommodation',
        name: cabin.title,
        description: cabin.description,
        occupancy: { '@type': 'QuantitativeValue', maxValue: cabin.maxGuests },
      },
    })),
  }
}
