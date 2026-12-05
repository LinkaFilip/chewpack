import { getSiteUrl, latestDownloadVersion } from './site'

const productName = 'ChewPack'
const price: 20 | null = null // example: "19.00"
const priceCurrency = 'EUR'

const siteUrl = getSiteUrl()

const softwareApplication = {
  '@type': 'SoftwareApplication',
  '@id': `${siteUrl}/#software`,
  name: productName,
  url: siteUrl,
  image: `${siteUrl}/chew-pack-interface.jpg`,
  screenshot: `${siteUrl}/chew-pack-interface.jpg`,
  description:
    'ChewPack is a free font editor for Windows for designers, lettering artists and studios who want to draw, space, test and export original typefaces.',
  applicationCategory: 'DesignApplication',
  operatingSystem: 'Windows',
  softwareVersion: latestDownloadVersion,
  creator: {
    '@id': `${siteUrl}/#organization`
  },
  featureList: [
    'Glyph drawing with pen, shape and knife tools',
    'Spacing, auto-spacing and kerning',
    'OpenType features, including ligatures and small caps',
    'Masters and instances',
    'Language coverage for accented letters',
    'Opens TTF, OTF, WOFF and WOFF2 fonts',
    'Exports OTF, TTF, WOFF2, WOFF and UFO',
    'Built-in Python scripting'
  ],
  ...(price
    ? {
        offers: {
          '@type': 'Offer',
          price,
          priceCurrency,
          availability: 'https://schema.org/InStock',
          url: siteUrl
        }
      }
    : {})
}

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'ChewPack',
      url: siteUrl
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      name: 'ChewPack',
      url: siteUrl,
      publisher: {
        '@id': `${siteUrl}/#organization`
      }
    },
    {
      '@type': 'WebPage',
      '@id': `${siteUrl}/#webpage`,
      url: siteUrl,
      name: 'ChewPack: Free Font Editor for Windows',
      description:
        'Make your own fonts with ChewPack, a free font editor for Windows. Draw glyphs, space and kern, add OpenType features and export OTF, TTF and WOFF2.',
      isPartOf: {
        '@id': `${siteUrl}/#website`
      },
      about: {
        '@id': `${siteUrl}/#software`
      },
      mainEntity: {
        '@id': `${siteUrl}/#software`
      }
    },
    softwareApplication
  ]
}
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is ChewPack?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'ChewPack is font creation software for designers who want to create original typefaces instead of only using existing fonts.'
      }
    },
    {
      '@type': 'Question',
      name: 'Who is ChewPack for?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'ChewPack is made for graphic designers, brand designers, lettering artists, type-design students, creative freelancers and small studios.'
      }
    },
    {
      '@type': 'Question',
      name: 'Can I create a font from my own lettering?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'ChewPack is designed to help you turn original letterforms into a usable font by drawing, refining, spacing and testing glyphs.'
      }
    },
    {
      '@type': 'Question',
      name: 'Which font formats can ChewPack export?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'ChewPack exports OpenType (OTF), TrueType (TTF), WOFF2 and WOFF for the web, and UFO or VFJ sources for other font editors.'
      }
    }
  ]
}

export function SeoSchema () {
  return (
    <script
      type='application/ld+json'
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema)
      }}
    />
  )
}
