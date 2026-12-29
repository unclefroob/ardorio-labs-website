import { Link } from 'react-router-dom'
import Logo from '../components/Logo'

const columns = [
  {
    title: 'What we make',
    links: [
      ['CRMs', '/ai-native-crm'],
      ['Staff apps and intranets', '/services/staff-apps'],
      ['Internal tools', '/services/spreadsheet-to-app'],
      ['Client portals', '/services/client-portals'],
      ['New products', '/services/mvp'],
      ['AI and automation', '/services/applied-ai'],
      ['AI training', '/services/training'],
    ],
  },
  {
    title: 'Our products',
    links: [
      ['Ardorio AI', '/ardorio-ai'],
      ['Rosterio', '/rosterio'],
      ['PathIQ', '/pathiq'],
      ['Advanta HR', '/advanta-hr'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['Services', '/services'],
      ['Work', '/work'],
      ['Guides', '/guides'],
      ['Newsroom', '/newsroom'],
      ['Contact', '/contact'],
      ['Client login', '/login'],
    ],
  },
]

export default function SiteFooter() {
  return (
    <footer className="site-page site-footer">
      <div className="wrap">
        <div className="cols-4 site-footer-columns">
          <div className="stack">
            <div className="wordmark">
              <Logo size={26} />
              ardorio
            </div>
            <p className="copy">
              Custom software for Australian businesses. Built properly, owned by you.
            </p>
            <a href="mailto:hello@ardorio.co">hello@ardorio.co</a>
          </div>
          {columns.map((c) => (
            <div key={c.title} className="site-footer-column">
              <div>{c.title}</div>
              {c.links.map(([label, to]) => (
                <Link key={label} to={to}>
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="site-footer-small">
          <span>© {new Date().getFullYear()} Ardorio Pty Ltd</span>
          <span>ABN 67 676 147 658</span>
          <span>Built in Australia</span>
        </div>
      </div>
    </footer>
  )
}
