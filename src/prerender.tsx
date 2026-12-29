import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { AppRoutes } from './App'
import { services } from './data/services'
import { GUIDES_CHECKED, pageMeta, type PageMeta } from './site/pageMeta'

/** Public pages to write out as HTML. News articles are added by the build script. */
export const paths = [
  ...new Set([
    ...Object.values(pageMeta).map((p) => p.path),
    '/ardorio-ai',
    '/services',
    ...services.map((s) => `/services/${s.slug}`),
    '/work',
    '/work/pathiq',
    '/work/rosterio',
    '/contact',
    '/newsroom',
  ]),
]

export function render(path: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  )
}

/** The day a guide was last checked, for the sitemap. */
export function lastChecked(path: string): string | undefined {
  const page = Object.values(pageMeta).find((p: PageMeta) => p.path === path)
  return page?.kind === 'guide' ? GUIDES_CHECKED : undefined
}
