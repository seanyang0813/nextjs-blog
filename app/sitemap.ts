import type { MetadataRoute } from 'next'
import { getSortedPostsData } from '@/lib/posts'
import { siteConfig } from '@/lib/site-config'

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getSortedPostsData()

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${siteConfig.url}/posts/${post.id}`,
    lastModified: new Date(post.date),
  }))

  return [
    { url: siteConfig.url, lastModified: new Date() },
    { url: `${siteConfig.url}/blog`, lastModified: new Date() },
    { url: `${siteConfig.url}/projects`, lastModified: new Date() },
    ...postEntries,
  ]
}
