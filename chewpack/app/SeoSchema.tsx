import { getSiteUrl, latestDownloadUrl, latestDownloadVersion } from './site'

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
  operatingSystem: 'Windows 10, Windows 11',
  softwareVersion: latestDownloadVersion,
  downloadUrl: `${siteUrl}${latestDownloadUrl}`,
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
    'Exports variable fonts',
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
        'Make your own fonts with ChewPack, a free font editor for Windows. Draw glyphs, space and kern, add OpenType features and export OTF, TTF, WOFF2 and variable fonts.',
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
// Shown on the homepage and sent as FAQPage data, so the two always match.
export const faqs = [
  {
    question: 'What is ChewPack?',
    answer: 'ChewPack is font creation software for designers who want to create original typefaces instead of only using existing fonts.'
  },
  {
    question: 'Who is ChewPack for?',
    answer: 'ChewPack is made for graphic designers, brand designers, lettering artists, type-design students, creative freelancers and small studios.'
  },
  {
    question: 'Can I create a font from my own lettering?',
    answer: 'ChewPack is designed to help you turn original letterforms into a usable font by drawing, refining, spacing and testing glyphs.'
  },
  {
    question: 'Which font formats can ChewPack export?',
    answer: 'ChewPack exports OpenType (OTF), TrueType (TTF) and variable fonts, WOFF2 and WOFF for the web, and UFO or VFJ sources for other font editors.'
  },
  {
    question: 'Is ChewPack free?',
    answer: 'Yes. ChewPack is a free font editor. Download the installer and start making fonts.'
  },
  {
    question: 'Which operating systems does ChewPack run on?',
    answer: 'ChewPack runs on Windows 10 and Windows 11.'
  },
  {
    question: 'Can I open and edit existing fonts?',
    answer: 'Yes. ChewPack opens TTF, OTF, WOFF, WOFF2 and TTC fonts as editable projects, so you can change glyphs, spacing and kerning and export them again.'
  },
  {
    question: 'Can ChewPack make variable fonts?',
    answer: 'Yes. Draw two or more masters, such as a light and a bold, and ChewPack exports a variable font or separate named instances like Medium or Semibold.'
  },
  {
    question: 'Does ChewPack support accented letters and other languages?',
    answer: 'Yes. Choose the languages your font should cover and ChewPack lists the letters they need, shows your coverage, and builds accented letters from components and anchors.'
  },
  {
    question: 'Can I automate work in ChewPack?',
    answer: 'Yes. Python 3.13 is built in with a FontParts-style API, so you can script repetitive tasks without installing anything.'
  }
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer }
  }))
}

export function SeoSchema () {
  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  )
}
