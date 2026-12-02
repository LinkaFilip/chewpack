export const defaultSiteUrl = 'https://chewpack.app'

export const previousDownloadUrl = '/downloads/ChewPackSetup-1.1.3.exe'
export const previousDownloadVersion = '1.1.3'

export const latestDownloadUrl = '/downloads/ChewPackSetup-1.2.4.exe'
export const latestDownloadVersion = '1.2.4'

export function getSiteUrl () {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? process.env.SITE_URL ?? defaultSiteUrl

  return siteUrl.replace(/\/$/, '')
}
