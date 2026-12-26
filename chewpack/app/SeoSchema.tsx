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
    answer: 'A font editor. You draw the letters, space and kern them, and export a font you can install or use on a website.'
  },
  {
    question: 'Who is ChewPack for?',
    answer: 'Anyone drawing their own typeface, whether that\'s your first font or your tenth.'
  },
  {
    question: 'Can I create a font from my own lettering?',
    answer: 'Yes. Draw each letter with the pen and shape tools, then space it and test it in real words.'
  },
  {
    question: 'Which font formats can ChewPack export?',
    answer: 'OTF, TTF and variable fonts for desktop use, WOFF2 and WOFF for the web, and UFO or VFJ if you want to continue in another editor.'
  },
  {
    question: 'Is ChewPack free?',
    answer: 'Yes.'
  },
  {
    question: 'Which operating systems does ChewPack run on?',
    answer: 'Windows 10 and 11. There\'s no Mac or Linux version at the moment.'
  },
  {
    question: 'Can I open and edit existing fonts?',
    answer: 'Yes. Open a TTF, OTF, WOFF, WOFF2 or TTC file and it becomes a project you can edit like any other.'
  },
  {
    question: 'Can ChewPack make variable fonts?',
    answer: 'Yes. Draw a light and a bold master and export a variable font, or separate styles such as Medium and Semibold.'
  },
  {
    question: 'Does ChewPack support accented letters and other languages?',
    answer: 'Yes. Pick the languages you want to support and ChewPack shows which letters are still missing. Accented letters are built from the base letter and the accent, so you draw each accent once.'
  },
  {
    question: 'Can I script ChewPack?',
    answer: 'Yes, in Python 3.13, which comes built in.'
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
