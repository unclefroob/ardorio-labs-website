import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { AppRoutes } from './App'
import { services } from './data/services'
import { pageMeta } from './site/pageMeta'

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
