import { profile } from '~/data/profile'

export interface PageSeoOptions {
  title?: string
  description: string
  path: string
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  tags?: readonly string[]
  image?: string
}

function resolvePageTitle(title?: string): string {
  if (!title) return `${profile.name} — ${profile.role}`
  if (title.includes(profile.name)) return title
  return `${title} — ${profile.name}`
}

function resolveCanonicalUrl(path: string): string {
  if (!path || path === '/') return `${profile.siteUrl}/`
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${profile.siteUrl}${normalized}`
}

export function usePageSeo(options: PageSeoOptions): void {
  const fullTitle = resolvePageTitle(options.title)
  const ogTitle = options.type === 'article' && options.title ? options.title : fullTitle
  const canonicalUrl = resolveCanonicalUrl(options.path)
  const image = options.image ?? profile.ogImage

  useSeoMeta({
    title: fullTitle,
    description: options.description,
    ogTitle,
    ogDescription: options.description,
    ogUrl: canonicalUrl,
    ogType: options.type ?? 'website',
    ogImage: image,
    twitterCard: 'summary_large_image',
    twitterTitle: ogTitle,
    twitterDescription: options.description,
    twitterImage: image,
    ...(options.type === 'article' && options.publishedTime
      ? { articlePublishedTime: options.publishedTime }
      : {}),
    ...(options.type === 'article' && options.modifiedTime
      ? { articleModifiedTime: options.modifiedTime }
      : {}),
    ...(options.type === 'article' && options.tags?.length
      ? { articleTag: [...options.tags] }
      : {}),
  })

  useHead({
    link: [
      { rel: 'canonical', href: canonicalUrl },
    ],
  })
}
