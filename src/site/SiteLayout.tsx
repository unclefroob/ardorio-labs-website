import type { ReactNode } from 'react'
import SiteFooter from './SiteFooter'
import SiteHeader from './SiteHeader'
import './site.css'

/**
 * The public shell. `site` switches the shared colour names (cream, stone, ink)
 * to the dark palette, so pages that kept their content pick up the new look.
 * Client dashboards pass `light` and keep the look their clients already use.
 */
export default function SiteLayout({ light, children }: { light?: boolean; children: ReactNode }) {
  return (
    <div className="site-shell">
      <SiteHeader />
      <main className={light ? 'site-light' : 'site'}>{children}</main>
      <SiteFooter />
    </div>
  )
}
