import type { MetadataRoute } from 'next'
import { categories, documents, features, guideHref, guides } from '@/content/docs'
import { getSiteUrl } from './site'

export default function sitemap (): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl()

  const docsPaths = [
    '/docs',
    '/docs/shortcuts',
    ...guides.map(guideHref),
    ...categories.map(category => `/docs/topic/${category.id}`),
    ...[...features, ...documents].map(item => `/docs/${item.id}`)
  ]

  // No lastModified: stamping every page with the build time on each deploy
  // teaches Google to ignore the dates. Add real per-page dates here if they
  // ever exist.
  return [
    {
      url: siteUrl,
      changeFrequency: 'weekly',
      priority: 1
    },
    ...docsPaths.map(path => ({
      url: `${siteUrl}${path}`,
      changeFrequency: 'monthly' as const,
      priority: 0.6
    }))
  ]
}
