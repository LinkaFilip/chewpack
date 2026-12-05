import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import { getSiteUrl } from './site'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = 'ChewPack: Free Font Editor for Windows'
const description =
  'Make your own fonts with ChewPack, a free font editor for Windows. Draw glyphs, space and kern, add OpenType features and export OTF, TTF and WOFF2.'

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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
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
