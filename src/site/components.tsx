import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { icons, type IconName } from './icons'
import { MotionContext, useMotion } from './motion'
import { pageMeta, related, type PageMeta, type PageName } from './pageMeta'
import { JsonLd } from './JsonLd'
import { crumbs, pageSchema } from './schema'

/** Wraps a redesigned page: its search details, its styles and the pause state for its drawings. */
export function SitePage({ page, children }: { page: PageName; children: ReactNode }) {
  const [paused, setPaused] = useState(false)
  const meta: PageMeta = pageMeta[page]
  const trail = crumbs(meta)
  const next = related[page] ?? []
  return (
    <MotionContext.Provider value={{ paused, toggle: () => setPaused((p) => !p) }}>
      <SEO
        fullTitle={meta.title}
        description={meta.description}
        canonical={meta.path}
        ogImage={meta.ogImage}
      />
      <div className="site-page">
        <JsonLd data={pageSchema(meta)} />
        {trail.length > 2 && (
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol className="wrap">
              {trail.map(([name, path]) => (
                <li key={path}>
                  {path === meta.path ? (
                    <span aria-current="page">{name}</span>
                  ) : (
                    <Link to={path}>{name}</Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className={paused ? 'paused' : undefined}>{children}</div>
        {next.length > 0 && (
          <section className="wrap band">
            <h2 className="display size-l" style={{ marginBottom: 40 }}>
              Read next
            </h2>
            <PageCards pages={next} />
          </section>
        )}
      </div>
    </MotionContext.Provider>
  )
}

export function PauseButton() {
  const { paused, toggle } = useMotion()
  return (
    <div className="pause-row">
      <button type="button" className="pause" onClick={toggle}>
        {paused ? 'Play animations' : 'Pause animations'}
      </button>
    </div>
  )
}

export function Actions({ children }: { children: ReactNode }) {
  return <div className="actions">{children}</div>
}

/** A link that looks like a button. Paths inside the site use the router; everything else is a plain link. */
export function Button({
  href,
  outline,
  download,
  children,
}: {
  href: string
  outline?: boolean
  download?: boolean
  children: ReactNode
}) {
  const className = `button ${outline ? 'button-outline' : 'button-solid'}`
  return href.startsWith('/') && !download ? (
    <Link to={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className} download={download}>
      {children}
    </a>
  )
}

export function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link to={href} className="more-link">
      {children}
    </Link>
  )
}

interface HeroProps {
  title: string
  kicker?: ReactNode
  intro: ReactNode
  note?: ReactNode
  children: ReactNode
}

export function Hero({ title, kicker, intro, note, children }: HeroProps) {
  return (
    <section style={{ position: 'relative' }}>
      <div className="beam" style={{ top: -84 }} aria-hidden="true" />
      <div className="wrap hero">
        {kicker && <div className="hero-kicker">{kicker}</div>}
        <h1 className="display size-xl">{title}</h1>
        <p className="copy hero-intro">{intro}</p>
        {children}
        {note && <p className="hero-note">{note}</p>}
      </div>
    </section>
  )
}

/** The closing section that asks people to get in touch. */
export function Talk({
  title,
  text,
  children,
}: {
  title: string
  text: ReactNode
  children: ReactNode
}) {
  return (
    <section id="talk" className="talk">
      <div className="talk-light" aria-hidden="true" />
      <div className="wrap">
        <div className="stack">
          <h2 className="display size-l">{title}</h2>
          <p className="copy">{text}</p>
          <div className="actions">{children}</div>
        </div>
      </div>
    </section>
  )
}

export function Questions({
  title,
  plain,
  children,
}: {
  title: string
  plain?: boolean
  children: ReactNode
}) {
  return (
    <section className={plain ? undefined : 'tint'}>
      <div className="wrap band split-5-7" style={{ alignItems: 'start' }}>
        <h2 className="display size-l">{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  )
}

export function Question({
  q,
  open,
  children,
}: {
  q: string
  open?: boolean
  children: ReactNode
}) {
  return (
    <details open={open}>
      <summary className="display size-m">{q}</summary>
      <p className="copy">{children}</p>
    </details>
  )
}

const SIZES: Record<string, [number, number]> = {
  '/site/roster-week.webp': [1600, 1011],
  '/site/award-flag.webp': [640, 1160],
}

interface ScreenshotProps {
  src: string
  alt: string
  height?: number
  maxHeight?: number
}

export function Screenshot({ src, alt, height, maxHeight }: ScreenshotProps) {
  const [w, h] = SIZES[src]
  return (
    <div style={{ position: 'relative' }}>
      <div className="glow" aria-hidden="true" />
      <div
        style={{ position: 'relative', borderRadius: 16, overflow: 'hidden', height, maxHeight }}
      >
        <img
          src={src}
          alt={alt}
          width={w}
          height={h}
          loading="lazy"
          className={w > h ? 'screenshot wide-shot' : 'screenshot'}
        />
      </div>
    </div>
  )
}

export function Figure({ bare, children }: { bare?: boolean; children: ReactNode }) {
  return (
    <div className="figure">
      <div className="glow" aria-hidden="true" />
      <div className={bare ? undefined : 'panel roomy'}>{children}</div>
    </div>
  )
}

export function Icon({ name }: { name: IconName }) {
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 44 44"
      fill="none"
      stroke="#C9A9FF"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  )
}

export function IconItem({
  icon,
  title,
  children,
}: {
  icon: IconName
  title: string
  children: ReactNode
}) {
  return (
    <div className="stack item">
      <Icon name={icon} />
      <h3 className="display size-m">{title}</h3>
      <p className="copy">{children}</p>
    </div>
  )
}

export function Item({
  title,
  number,
  children,
}: {
  title: string
  number?: number
  children: ReactNode
}) {
  return (
    <div className="stack item">
      {number && (
        <span className="display item-number" aria-hidden="true">
          {number}
        </span>
      )}
      <h3 className="display size-m">{title}</h3>
      <p className="copy">{children}</p>
    </div>
  )
}

export function Timeline({ count, children }: { count: 4 | 5; children: ReactNode }) {
  return (
    <>
      <div className="progress" aria-hidden="true">
        <i />
      </div>
      <div className={count === 4 ? 'cols-4' : 'cols-5'}>{children}</div>
    </>
  )
}

export function ListColumn({
  title,
  blue,
  children,
}: {
  title: string
  blue?: boolean
  children: ReactNode
}) {
  return (
    <div className="list-column">
      <h3 className="display size-m" style={{ color: blue ? '#8FD6FF' : '#C9A9FF' }}>
        {title}
      </h3>
      <ul>{children}</ul>
    </div>
  )
}

export function DetailRow({
  title,
  lead,
  children,
}: {
  title: string
  lead: string
  children: ReactNode
}) {
  return (
    <div className="detail-row">
      <div className="display size-m">{title}</div>
      <div>
        <div style={{ fontWeight: 500 }}>{lead}</div>
        <div style={{ color: '#BDB3CC', marginTop: 4 }}>{children}</div>
      </div>
    </div>
  )
}

export function Quote({ tight, children }: { tight?: boolean; children: ReactNode }) {
  return (
    <section className="wrap band" style={tight ? { paddingTop: 0 } : undefined}>
      <blockquote className="quote">
        <p className="display">“{children}”</p>
        <footer>
          <span>Calum Batey</span>, founder of PathIQ
        </footer>
      </blockquote>
    </section>
  )
}

/** Links to other pages, each with its description. */
export function PageCards({ pages }: { pages: PageName[] }) {
  return (
    <div className="cols-3 page-cards">
      {pages.map((p) => (
        <Link key={p} to={pageMeta[p].path} className="panel">
          <h3 className="display size-m">{pageMeta[p].name}</h3>
          <p className="copy">{pageMeta[p].description}</p>
        </Link>
      ))}
    </div>
  )
}

/** A link to someone else's page that backs up what the text says. */
export function Source({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="source">
      {children}
    </a>
  )
}

/** A table that turns into a labelled list on phones. */
export function CompareTable({
  columns,
  rows,
}: {
  columns: string[]
  rows: [string, ...ReactNode[]][]
}) {
  return (
    <table className="compare lined">
      <thead>
        <tr>
          {columns.map((c, i) => (
            <th key={i} scope="col">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([head, ...cells]) => (
          <tr key={head}>
            <th scope="row">{head}</th>
            {cells.map((cell, i) => (
              <td key={i} data-l={columns[i + 1]}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/** A full-width section with a heading. */
export function Section({
  id,
  title,
  intro,
  tint,
  children,
}: {
  id?: string
  title: string
  intro?: ReactNode
  tint?: boolean
  children: ReactNode
}) {
  return (
    <section id={id} className={tint ? 'tint' : undefined}>
      <div className="wrap band">
        <div className="stack" style={{ marginBottom: 48 }}>
          <h2 className="display size-l" style={{ maxWidth: '24ch' }}>
            {title}
          </h2>
          {intro && <p className="copy">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  )
}
