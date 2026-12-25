import type { Metadata } from 'next'
import { Geist_Mono } from 'next/font/google'
import localFont from 'next/font/local'
import Script from 'next/script'
import './globals.css'
import { getSiteUrl } from './site'

const ronzino = localFont({
  variable: '--font-ronzino',
  display: 'swap',
  src: [
    { path: './fonts/Ronzino-Regular.woff2', weight: '400', style: 'normal' },
    { path: './fonts/Ronzino-Oblique.woff2', weight: '400', style: 'italic' },
    { path: './fonts/Ronzino-Medium.woff2', weight: '500', style: 'normal' },
    { path: './fonts/Ronzino-MediumOblique.woff2', weight: '500', style: 'italic' },
    { path: './fonts/Ronzino-Bold.woff2', weight: '700', style: 'normal' },
    { path: './fonts/Ronzino-BoldOblique.woff2', weight: '700', style: 'italic' }
  ]
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = 'ChewPack: Free Font Editor for Windows'
const description =
  'Make your own fonts with ChewPack, a free font editor for Windows. Draw glyphs, space and kern, add OpenType features and export OTF, TTF, WOFF2 and variable fonts.'

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title,
  description,
  applicationName: 'ChewPack',
  keywords: [
    'font editor',
    'free font editor',
    'font editor for Windows',
    'font creation software',
    'font maker',
    'make your own font',
    'create a font',
    'typeface design software',
    'type design software',
    'glyph editor',
    'kerning tool',
    'font spacing',
    'OpenType features',
    'font masters',
    'export OTF TTF WOFF2',
    'variable font export',
    'edit TTF and OTF fonts',
    'font hinting',
    'font proofing',
    'Python font scripting',
    'lettering to font',
    'FontLab alternative',
    'Glyphs alternative for Windows',
    'FontForge alternative'
  ],
  openGraph: {
    type: 'website',
    siteName: 'ChewPack',
    title,
    description,
    images: [{ url: '/chew-pack-interface.jpg', width: 2880, height: 1700, alt: 'The ChewPack font editor' }]
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/chew-pack-interface.jpg']
  }
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang='en'
      className={`${ronzino.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <Script
          async
          src='https://www.googletagmanager.com/gtag/js?id=G-V5ZQLEJN0Z'
          strategy='afterInteractive'
        />
        <Script id='google-analytics' strategy='afterInteractive'>
          {`
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-V5ZQLEJN0Z');
`}
        </Script>
      </head>
      <body className='min-h-full flex flex-col'>{children}</body>
    </html>
  )
}
