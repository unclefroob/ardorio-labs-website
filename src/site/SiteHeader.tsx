import { useEffect, useRef, useState } from 'react'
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
  const { pathname, key } = useLocation()
  // The menu belongs to the page visit it was opened on, so following a link closes it.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === key
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpenOn(null)
      menuButton.current?.focus()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const under = (base: string) => pathname === base || pathname.startsWith(`${base}/`)
  return (
    <header className="site-page site-header">
      <div className="wrap">
        <Link to="/" aria-label="Ardorio home" className="wordmark">
          <Logo size={26} />
          ardorio
        </Link>
        <nav id="site-nav" className={open ? 'site-nav open' : 'site-nav'} aria-label="Main">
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
          <Link to="/contact?type=call" className="menu-only">
            Book a call
          </Link>
        </nav>
        <span className="site-header-actions">
          <Link to="/contact?type=call" className="desktop-only">
            Book a call
          </Link>
          <Link to="/contact" className="button button-outline">
            Talk to us
          </Link>
          <button
            ref={menuButton}
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpenOn(open ? null : key)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </span>
      </div>
    </header>
  )
}
