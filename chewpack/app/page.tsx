import Image from 'next/image'
import Link from 'next/link'
import { SeoSchema } from './SeoSchema'
import { SiteHeader } from './SiteHeader'
import {
  latestDownloadUrl,
  latestDownloadVersion,
  previousDownloadUrl,
  previousDownloadVersion
} from './site'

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

          <div className='flex flex-1 flex-col gap-12 py-10 lg:gap-16 lg:py-14'>
            <div className='w-full max-w-3xl'>
              <a
                href={latestDownloadUrl}
                download
                className='inline-flex items-center gap-2 rounded-full border border-[#d8dde3] bg-white py-1 pl-1 pr-3 text-xs font-medium text-[#53616e] transition hover:border-[#101418]'
              >
                <span className='rounded-full bg-emerald-500 px-2 py-0.5 font-bold uppercase tracking-wide text-white'>
                  New
                </span>
                Version {latestDownloadVersion} is out
              </a>

              <h1 className='mt-6 text-5xl font-semibold leading-[0.98] tracking-tight text-[#101418] sm:text-6xl lg:text-7xl'>
                From first curve
                <br />
                to finished font.
              </h1>
              <p className='mt-6 max-w-xl text-lg leading-8 text-[#53616e]'>
                ChewPack is a free font editor for Windows. Draw glyphs point by
                point, space and kern them with real words in view, then export
                OpenType, TrueType or web fonts when they&rsquo;re ready.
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

            <figure className='overflow-hidden rounded-xl border border-[#d8dde3] bg-white shadow-[0_1px_2px_rgba(16,20,24,0.04),0_24px_48px_-24px_rgba(16,20,24,0.25)]'>
              <Image
                src='/chew-pack-interface.jpg'
                alt='ChewPack editing a Czech italic font: the glyph grid, proofing panel and inspector'
                width={2880}
                height={1700}
                priority
                sizes='(min-width: 1280px) 1216px, 100vw'
                className='block h-auto w-full'
              />
            </figure>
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
