import type { Metadata } from 'next'
import Link from 'next/link'
import { faqs, SeoSchema } from './SeoSchema'
import { SiteHeader } from './SiteHeader'
import {
  latestDownloadUrl,
  latestDownloadVersion,
  previousDownloadUrl,
  previousDownloadVersion
} from './site'

export const metadata: Metadata = {
  alternates: { canonical: '/' }
}

const features = [
  {
    title: 'Draw glyphs',
    text: 'Pen, Rectangle, Ellipse, Knife and Fill tools, Tunni lines, guides, components and anchors. A live preview under the editor shows each letter in real words while you draw.',
    href: '/docs/topic/drawing'
  },
  {
    title: 'Space and kern',
    text: 'Set side bearings by hand or with auto-spacing, kern with groups so O, C, G and Q move together, and let kerning suggestions point out the pairs that need work.',
    href: '/docs/topic/kerning'
  },
  {
    title: 'OpenType features',
    text: 'Ligatures, small caps, figures and stylistic sets. Name a glyph f_i, a.sc or g.ss01 and ChewPack writes the feature code for you.',
    href: '/docs/topic/features'
  },
  {
    title: 'Masters and variable fonts',
    text: 'Draw a light and a bold master, blend everything in between, and export named instances or a single variable font.',
    href: '/docs/topic/masters'
  },
  {
    title: 'Languages and accents',
    text: 'Pick the languages your font should support. ChewPack lists the letters they need, tracks your coverage and builds accented letters from components.',
    href: '/docs/topic/glyph-set'
  },
  {
    title: 'Open and export fonts',
    text: 'Open existing TTF, OTF, WOFF, WOFF2 and TTC fonts as editable projects. Export OTF, TTF, WOFF2, WOFF, variable fonts, or UFO and VFJ sources.',
    href: '/docs/topic/import-export'
  },
  {
    title: 'Proofing',
    text: 'Set your own text at any size, compare styles side by side, switch features on and off, and print a PDF proof with a waterfall and your full character set.',
    href: '/docs/topic/proofing'
  },
  {
    title: 'Python scripting',
    text: 'Python 3.13 is built in, with a FontParts-style API, so you can automate repetitive work without installing anything.',
    href: '/docs/topic/scripting'
  }
]

const steps = [
  {
    title: 'Start a font',
    text: 'Name your typeface and choose the languages it covers. ChewPack sets up the glyphs you need.'
  },
  {
    title: 'Draw the letters',
    text: 'Draw each glyph, or start b from d and m from n, then refine the outlines.'
  },
  {
    title: 'Space, kern and proof',
    text: 'Tune the white space between letters, kern the tricky pairs and test the font in real text.'
  },
  {
    title: 'Check and export',
    text: 'Check font finds missing names, broken features and stray points. Then export a font you can install and use.'
  }
]

const specs = [
  { label: 'Price', value: 'Free' },
  { label: 'Platform', value: 'Windows 10 and Windows 11' },
  { label: 'Opens', value: 'TTF, OTF, WOFF, WOFF2, TTC' },
  { label: 'Exports', value: 'OTF, TTF, WOFF2, WOFF, variable fonts, UFO, VFJ' },
  { label: 'Scripting', value: 'Python 3.13, built in' }
]

export default function Home () {
  return (
    <>
      <SeoSchema />
      <main className='min-h-screen bg-[#f4f6f8] text-[#101418]'>
        <section className='mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-5 sm:px-6 lg:px-8'>
          <SiteHeader />

          <div className='flex flex-1 items-center py-10'>
            <div className='w-full max-w-3xl'>
              <p className='mb-5 text-sm font-semibold uppercase tracking-wide text-[#53616e]'>
                Free font editor for Windows
              </p>
              <h1 className='text-5xl font-semibold leading-[0.98] tracking-tight text-[#101418] sm:text-6xl lg:text-7xl'>
                Make fonts
                <br />
                worth chewing on.
              </h1>
              <p className='mt-6 max-w-xl text-lg leading-8 text-[#53616e]'>
                ChewPack is a free font editor for Windows. Make your own
                typeface glyph by glyph, space and kern it with real words in
                view, add OpenType features, then export OTF, TTF, WOFF2 or a variable font when
                it&rsquo;s ready.
              </p>

              <div className='mt-8 flex flex-col gap-3 sm:flex-row'>
                <a
                  href={latestDownloadUrl}
                  download
                  className='inline-flex items-center justify-center gap-2 rounded-md bg-[#101418] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#26313a]'
                >
                  <svg
                    viewBox='0 0 16 16'
                    width='16'
                    height='16'
                    fill='currentColor'
                    aria-hidden='true'
                  >
                    <path d='M0 0h7.5v7.5H0zM8.5 0H16v7.5H8.5zM0 8.5h7.5V16H0zM8.5 8.5H16V16H8.5z' />
                  </svg>
                  Download v{latestDownloadVersion} for Windows
                  <span className='rounded bg-emerald-500 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white'>
                    New
                  </span>
                </a>
                <a
                  href={previousDownloadUrl}
                  download
                  className='inline-flex items-center justify-center rounded-md border border-[#c9d1d9] bg-white px-6 py-3.5 text-sm font-semibold text-[#101418] transition hover:bg-[#e9edf1]'
                >
                  Download previous version (v{previousDownloadVersion})
                </a>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby='features'
          className='border-t border-[#d8dde3] bg-white px-4 py-14 sm:px-6 lg:px-8'
        >
          <div className='mx-auto w-full max-w-7xl'>
            <h2 id='features' className='text-3xl font-semibold tracking-tight'>
              Everything you need to make a font
            </h2>
            <p className='mt-4 max-w-2xl leading-7 text-[#53616e]'>
              ChewPack covers the whole job of type design, from the first
              outline to a finished font file.
            </p>
            <div className='mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4'>
              {features.map(feature => (
                <article
                  key={feature.title}
                  className='flex flex-col rounded-lg border border-[#dce2e8] bg-[#fbfcfd] p-6'
                >
                  <h3 className='text-lg font-semibold'>{feature.title}</h3>
                  <p className='mt-3 flex-1 leading-7 text-[#5f6b77]'>{feature.text}</p>
                  <Link
                    href={feature.href}
                    className='mt-4 text-sm font-semibold text-[#101418] underline underline-offset-4 hover:text-[#26313a]'
                  >
                    Read the docs<span className='sr-only'> on {feature.title.toLowerCase()}</span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby='how-it-works'
          className='border-t border-[#d8dde3] px-4 py-14 sm:px-6 lg:px-8'
        >
          <div className='mx-auto w-full max-w-7xl'>
            <h2 id='how-it-works' className='text-3xl font-semibold tracking-tight'>
              How to make your own font
            </h2>
            <ol className='mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-4'>
              {steps.map((step, index) => (
                <li key={step.title}>
                  <span className='text-sm font-semibold text-[#53616e]'>
                    Step {index + 1}
                  </span>
                  <h3 className='mt-1 text-lg font-semibold'>{step.title}</h3>
                  <p className='mt-2 leading-7 text-[#5f6b77]'>{step.text}</p>
                </li>
              ))}
            </ol>
            <p className='mt-8 leading-7 text-[#53616e]'>
              New to ChewPack?{' '}
              <Link href='/docs' className='font-semibold text-[#101418] underline underline-offset-4'>
                Start with the documentation
              </Link>
              .
            </p>
          </div>
        </section>

        <section
          aria-labelledby='at-a-glance'
          className='border-t border-[#d8dde3] bg-white px-4 py-14 sm:px-6 lg:px-8'
        >
          <div className='mx-auto w-full max-w-7xl'>
            <h2 id='at-a-glance' className='text-3xl font-semibold tracking-tight'>
              At a glance
            </h2>
            <dl className='mt-8 grid max-w-3xl divide-y divide-[#e3e7ec] border-y border-[#e3e7ec]'>
              {specs.map(spec => (
                <div key={spec.label} className='grid gap-1 py-3 sm:grid-cols-[10rem_1fr]'>
                  <dt className='font-semibold'>{spec.label}</dt>
                  <dd className='text-[#53616e]'>{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section
          aria-labelledby='faq'
          className='border-t border-[#d8dde3] px-4 py-14 sm:px-6 lg:px-8'
        >
          <div className='mx-auto w-full max-w-7xl'>
            <h2 id='faq' className='text-3xl font-semibold tracking-tight'>
              Questions
            </h2>
            <dl className='mt-8 grid max-w-5xl gap-x-12 gap-y-8 md:grid-cols-2'>
              {faqs.map(({ question, answer }) => (
                <div key={question}>
                  <dt className='font-semibold'>{question}</dt>
                  <dd className='mt-2 leading-7 text-[#53616e]'>{answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

      </main>
    </>
  )
}
