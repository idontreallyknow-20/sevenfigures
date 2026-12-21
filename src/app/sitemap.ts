import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'
import { getWatchlist } from '@/lib/data'

export const revalidate = 3600

// No lastmod: page edits aren't tracked, and a date that is always "now" is ignored.
// Public research pages only. Portfolio, journal and forms are noindexed.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { securities } = await getWatchlist()
  return [
    { url: `${SITE_URL}/`, changeFrequency: 'daily', priority: 1 },
    { url: `${SITE_URL}/about`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/compare`, changeFrequency: 'weekly', priority: 0.5 },
    ...securities.map(s => ({
      url: `${SITE_URL}/stock/${s.ticker}`,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    })),
  ]
}
