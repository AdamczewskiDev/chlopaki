export function StructuredData() {
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Astral Concert',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Al. Prymasa Tysiąclecia 62',
      addressLocality: 'Warszawa',
      postalCode: '01-424',
      addressCountry: 'PL',
    },
    telephone: '501020522',
    email: 'office@astralconcert.pl',
    url: 'https://astralconcert.pl',
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(localBusinessSchema),
      }}
    />
  )
}

