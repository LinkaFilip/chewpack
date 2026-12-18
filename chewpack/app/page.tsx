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

/*
const features = [
  {
    title: 'Outline drawing',
    text: 'Build glyphs with editable nodes, clean handles and direct curve control.'
  },
  {
    title: 'Spacing and metrics',
    text: 'Tune widths and side bearings while checking how the typeface behaves in real words.'
  },
  {
    title: 'Font projects',
    text: 'Move from single characters to a complete project with glyph browsing and saved work.'
  },
  {
    title: 'Presentation export',
    text: 'Create polished demos that show the design process without screen-recording clutter.'
  }
]
*/

export default function Home () {
  return (
    <>
      <SeoSchema />
      <main className='min-h-screen bg-[#f4f6f8] text-[#101418]'>
        <section className='mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-5 sm:px-6 lg:px-8'>
          <SiteHeader />

          <div className='flex flex-1 items-center py-10'>
            <div className='w-full max-w-3xl'>
              <h1 className='text-5xl font-semibold leading-[0.98] tracking-tight text-[#101418] sm:text-6xl lg:text-7xl'>
                Make fonts
                <br />
                worth chewing on.
              </h1>
              <p className='mt-6 max-w-xl text-lg leading-8 text-[#53616e]'>
                ChewPack is a free font editor for Windows. Make your own
                typeface glyph by glyph, space and kern it with real words in
                view, add OpenType features, then export OTF, TTF or WOFF2 when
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

              <p className='mt-5 text-sm text-[#5f6b77]'>
                Free · Windows 10 and 11 · Opens TTF, OTF and WOFF ·{' '}
                <Link
                  href='/docs'
                  className='underline decoration-[#c9d1d9] underline-offset-4 transition hover:text-[#101418] hover:decoration-[#101418]'
                >
                  Read the docs
                </Link>
              </p>
            </div>
          </div>
        </section>

        <section
          aria-labelledby='faq'
          className='border-t border-[#d8dde3] bg-white px-4 py-14 sm:px-6 lg:px-8'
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

        {/* <section
          id='features'
          className='border-y border-[#d8dde3] bg-white px-4 py-14 sm:px-6 lg:px-8'
        >
          <div className='mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-4'>
            {features.map(feature => (
              <article
                key={feature.title}
                className='rounded-lg border border-[#dce2e8] bg-[#fbfcfd] p-6'
              >
                <h2 className='text-lg font-semibold'>{feature.title}</h2>
                <p className='mt-3 leading-7 text-[#5f6b77]'>{feature.text}</p>
              </article>
            ))}
          </div>
        </section> */}
      </main>
    </>
  )
}
