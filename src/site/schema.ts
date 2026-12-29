import { GUIDES_CHECKED, pageMeta, type PageMeta } from './pageMeta'

const BASE = 'https://ardorio.co'
const ORGANIZATION = { '@id': `${BASE}/#organization` }

/** The pages above this one, from home down, as [name, path]. */
export function crumbs({ name, path }: Pick<PageMeta, 'name' | 'path'>): [string, string][] {
  const parents: Record<string, [string, string]> = {
    '/services': ['Services', '/services'],
    '/guides': [pageMeta.Guides.name, pageMeta.Guides.path],
    '/advanta-hr': [pageMeta.AdvantaHR.name, pageMeta.AdvantaHR.path],
    '/work': ['Work', '/work'],
    '/newsroom': ['Newsroom', '/newsroom'],
  }
  const parent = parents[`/${path.split('/')[1]}`]
  const trail: [string, string][] = [['Home', '/']]
  if (parent && parent[1] !== path) trail.push(parent)
  if (path !== '/') trail.push([name, path])
  return trail
}

export function breadcrumbSchema(page: Pick<PageMeta, 'name' | 'path'>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs(page).map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: BASE + path,
    })),
  }
}

export function articleSchema(a: {
  type: 'Article' | 'NewsArticle'
  headline: string
  description: string
  path: string
  published: string
  modified?: string
  image?: string
}) {
  return {
    '@type': a.type,
    headline: a.headline,
    description: a.description,
    mainEntityOfPage: BASE + a.path,
    image: new URL(a.image || '/og-image.png', BASE).href,
    datePublished: a.published,
    dateModified: a.modified ?? a.published,
    author: { '@type': 'Organization', name: 'Ardorio', url: BASE },
    publisher: ORGANIZATION,
  }
}

export function pageSchema(page: PageMeta): object[] {
  const { kind, name, path, description, title } = page
  const url = BASE + path
  if (kind === 'home')
    return [
      {
        '@type': 'WebSite',
        '@id': `${BASE}/#website`,
        name: 'Ardorio',
        url,
        publisher: ORGANIZATION,
      },
    ]
  const trail = breadcrumbSchema(page)
  if (kind === 'service')
    return [
      trail,
      {
        '@type': 'Service',
        name,
        description,
        url,
        provider: ORGANIZATION,
        areaServed: ['Australia', 'New Zealand'].map((n) => ({ '@type': 'Country', name: n })),
      },
    ]
  if (kind === 'product')
    return [
      trail,
      {
        '@type': 'WebApplication',
        name,
        description,
        url,
        applicationCategory: path === '/pathiq' ? 'EducationalApplication' : 'BusinessApplication',
        operatingSystem: 'Any',
        creator: ORGANIZATION,
      },
    ]
  if (kind === 'guide')
    return [
      trail,
      articleSchema({
        type: 'Article',
        headline: title.split(' | ')[0],
        description,
        path,
        published: GUIDES_CHECKED,
      }),
    ]
  return [trail, { '@type': 'CollectionPage', name, description, url }]
}
