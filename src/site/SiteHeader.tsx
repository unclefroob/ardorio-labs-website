import { Link, useLocation } from 'react-router-dom'
import Logo from '../components/Logo'

const links = [
  {
    label: 'Custom builds',
    to: '/',
    also: ['/ai-native-crm', '/services', '/guides', '/ardorio-ai'],
  },
  { label: 'Rosterio', to: '/rosterio' },
  { label: 'PathIQ', to: '/pathiq' },
  { label: 'Advanta HR', to: '/advanta-hr' },
  { label: 'Work', to: '/work' },
  { label: 'Newsroom', to: '/newsroom' },
]

export default function SiteHeader() {
  const { pathname } = useLocation()
  const under = (base: string) => pathname === base || pathname.startsWith(`${base}/`)
  return (
    <header className="site-page site-header">
      <div className="wrap">
        <Link to="/" aria-label="Ardorio home" className="wordmark">
          <Logo size={26} />
          ardorio
        </Link>
        <nav className="site-nav" aria-label="Main">
          {links.map(({ label, to, also }) => {
            const on = to === '/' ? pathname === '/' || !!also?.some(under) : under(to)
            return (
              <Link
                key={to}
                to={to}
                className={on ? 'on' : undefined}
                aria-current={pathname === to ? 'page' : undefined}
              >
                {label}
              </Link>
            )
          })}
        </nav>
        <span className="site-header-actions">
          <Link to="/contact?type=call" className="desktop-only">
            Book a call
          </Link>
          <Link to="/contact" className="button button-outline">
            Talk to us
          </Link>
        </span>
      </div>
    </header>
  )
}
