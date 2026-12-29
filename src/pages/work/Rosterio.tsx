import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowLeft } from 'lucide-react'
import SEO from '../../components/SEO'
import { JsonLd } from '../../site/JsonLd'
import { breadcrumbSchema } from '../../site/schema'

const scope = [
  'Product strategy',
  'Web app for managers',
  'Rostering and Magic Fill',
  'Open shifts and shift swaps',
  'GPS clock-in and timesheets',
  'Payroll export',
  'iPhone and Android apps',
  'Billing through Stripe',
  'Launch',
]

const outcomes = [
  { value: 'All of it', label: 'Designed and made by us' },
  { value: 'AU and NZ', label: 'Rule checks, plus two US states' },
  { value: 'iPhone, Android', label: 'Staff apps' },
  { value: 'Live', label: 'at rosterio.app' },
]

const productFeatures = [
  {
    title: 'Rosters without the spreadsheet',
    body: `Plenty of businesses still do the roster in Excel or on a whiteboard. In Rosterio you drag people onto shifts and see the wage cost change as you go. You can save a good week as a template, publish to the whole team in one click and roster more than one location.`,
  },
  {
    title: 'Magic Fill does the first pass',
    body: `Magic Fill suggests people for the empty shifts. It looks at who can do the role, who’s available, how many hours they already have and what they cost. The manager checks the suggestions, changes what they like and publishes.`,
  },
  {
    title: 'Staff pick up open shifts',
    body: `When a shift can’t be covered, the manager offers it to the team. Staff see it on their phones and claim it, and the manager approves it, so nobody has to chase replies in a group chat. Rosterio keeps a record of every claim and approval.`,
  },
  {
    title: 'Clock-ins that lead to pay',
    body: `Staff clock in and out on their phones, and GPS checks they’re at work, so you don’t need a time clock on the wall. Timesheets fill in from those times and go to the manager to approve. Then you send them to Xero, or export a file for MYOB, Employment Hero and others.`,
  },
]

const engineDetails = [
  {
    title: 'People who can’t work it are ruled out',
    body: `Magic Fill starts with the people who hold the role, then takes out anyone on leave, already working or missing a certificate the shift needs. It also counts the shifts it has just handed out, so the limits you set on hours and rest still hold.`,
  },
  {
    title: 'You choose what matters most',
    body: `By default it shares hours fairly, so people with fewer hours come first. Managers can put cost first instead, or the certificates a shift asks for.`,
  },
  {
    title: 'The cost shows as you go',
    body: `The estimated wage cost changes as you add or move shifts, using each person’s rate and hours. You see it before you publish, which saves the surprise on payday.`,
  },
]

export default function RosterioCaseStudy() {
  return (
    <div className="pt-14">
      <SEO
        title="How We Built Rosterio Rostering Software"
        description="How Ardorio made Rosterio, its own rostering software for shift-based businesses, from rosters and Magic Fill to GPS clock-in and payroll."
        canonical="/work/rosterio"
        type="article"
      />
      <JsonLd data={[breadcrumbSchema({ name: 'Rosterio', path: '/work/rosterio' })]} />
      <div className="divider" />

      {/* Back */}
      <div className="max-w-6xl mx-auto px-6 py-6">
        <Link to="/work" className="btn-ghost text-xs inline-flex items-center gap-1.5">
          <ArrowLeft size={12} /> All work
        </Link>
      </div>

      {/* Header */}
      <div className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 right-0 w-[36rem] h-[36rem]"
          style={{
            background:
              'radial-gradient(circle at 60% 45%, rgba(134,59,255,0.14), rgba(71,191,255,0.10) 42%, transparent 70%)',
            filter: 'blur(32px)',
          }}
        />
      <div className="relative max-w-6xl mx-auto px-6 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              <span className="label">Live at rosterio.app</span>
            </div>
            <h1 className="font-serif text-5xl sm:text-6xl text-ink leading-tight">
              Rosterio
            </h1>
            <p className="text-stone-500 text-sm mt-2">
              Rostering software for businesses that run on shifts
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-col gap-4">
            <p className="text-stone-600 leading-relaxed">
              Rosterio is our own product. It covers rosters, clock-ins, leave and timesheets ready for payroll, and we designed, made and launched all of it.
            </p>
            <a
              href="https://rosterio.app"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost self-start"
            >
              Visit site <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
      </div>

      <div className="divider" />

      {/* Outcome stats */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {outcomes.map((stat) => (
            <div key={stat.label} className="p-6 bg-cream-200 rounded-2xl">
              <div className="font-serif text-2xl" style={{ color: 'var(--brand-text)' }}>{stat.value}</div>
              <div className="label mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="divider" />

      {/* What it is */}
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="label mb-4">The product</p>
            <h2 className="font-serif text-3xl text-ink">
              From the roster<br />
              <em>to payday.</em>
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-5 text-stone-700 leading-relaxed">
            <p>
              Rosterio is for businesses that run on shifts, like hospitality, retail, healthcare and venues. The roster gets done on a Sunday, people call in sick on Wednesday and somebody sorts out the pay by hand on Friday afternoon.
            </p>
            <p>
              It handles making and publishing the roster, filling the gaps, swaps, GPS clock-ins and sending timesheets to payroll. Staff get an iPhone or Android app, so they can check their shifts without scrolling through a group chat.
            </p>
            <p>
              We run it ourselves today, so we deal with the same things our clients do once their software is live.
            </p>
          </div>
        </div>
      </div>

      <div className="divider" />

      {/* Product features */}
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="mb-12">
          <p className="label mb-4">What managers get</p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <h2 className="font-serif text-3xl text-ink lg:col-span-5">
              The weekly jobs<br />
              <em>it takes off you.</em>
            </h2>
            <p className="text-stone-600 leading-relaxed lg:col-span-6">
              Each part of Rosterio started with something that annoys managers every week, like rebuilding a spreadsheet, chasing replies or finding a mistake on payday.
            </p>
          </div>
        </div>

        <div>
          {productFeatures.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="py-8 border-b border-cream-300 grid grid-cols-1 lg:grid-cols-12 gap-6"
            >
              <div className="lg:col-span-4 flex items-start gap-4">
                <h3 className="font-serif text-xl text-ink">{item.title}</h3>
              </div>
              <p className="lg:col-span-8 text-stone-600 leading-relaxed text-sm">
                {item.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="divider" />

      {/* Scheduling engine section */}
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="mb-12">
          <p className="label mb-4">Magic Fill</p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <h2 className="font-serif text-3xl text-ink lg:col-span-5">
              How it picks<br />
              <em>the right person.</em>
            </h2>
            <p className="text-stone-600 leading-relaxed lg:col-span-6">
              Magic Fill weighs up roles, availability, cost and fairness together. Nothing goes out until a manager has looked at it.
            </p>
          </div>
        </div>

        <div>
          {engineDetails.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="py-8 border-b border-cream-300 grid grid-cols-1 lg:grid-cols-12 gap-6"
            >
              <div className="lg:col-span-4 flex items-start gap-4">
                <h3 className="font-serif text-xl text-ink">{item.title}</h3>
              </div>
              <p className="lg:col-span-8 text-stone-600 leading-relaxed text-sm">
                {item.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="divider" />

      {/* What we built */}
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="label mb-4">Scope</p>
            <h2 className="font-serif text-3xl text-ink">Everything,<br /><em>end to end.</em></h2>
            <p className="text-stone-500 text-sm mt-4 leading-relaxed">
              One team did the product, the engineering and the launch.
            </p>
          </div>
          <div className="lg:col-span-7">
            <ul className="space-y-3">
              {scope.map((item) => (
                <li key={item} className="flex items-start gap-3 text-stone-700 text-sm py-2 border-b border-cream-200">
                  <span className="font-mono text-stone-400 shrink-0 mt-0.5">—</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="divider" />

      {/* How it works callout */}
      <div className="max-w-6xl mx-auto px-6 py-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-cream-200 rounded-2xl p-10 lg:p-14"
        >
          <p className="label mb-6">How it works</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="font-serif text-3xl text-ink mb-5">
                From roster to payroll<br />in one place.
              </h2>
              <p className="text-stone-600 leading-relaxed text-sm mb-5">
                Rosterio follows the way the week goes. You make the roster and publish it, deal with changes as they come up, then finish with timesheets that are approved and ready for payroll.
              </p>
              <p className="text-stone-600 leading-relaxed text-sm">
                Staff use the app to see their shifts, pick up open ones, ask for swaps and clock in. Managers see it all in one place.
              </p>
            </div>
            <div className="space-y-4">
              {[
                { step: '01', label: 'Build the roster', detail: 'Drag people on, or start with Magic Fill' },
                { step: '02', label: 'Publish to the team', detail: 'Staff get a notification on their phones' },
                { step: '03', label: 'Manage the week', detail: 'Approve swaps and open-shift claims as they come in' },
                { step: '04', label: 'Track attendance', detail: 'Timesheets fill in from GPS clock-ins' },
                { step: '05', label: 'Export to payroll', detail: 'Send to Xero, or export for MYOB and others' },
              ].map((row) => (
                <div key={row.step} className="flex items-start gap-4 p-4 bg-cream-100/70 rounded-xl">
                  <span className="label shrink-0 pt-0.5" style={{ color: 'var(--brand-text)' }}>{row.step}</span>
                  <div>
                    <p className="text-sm font-medium text-ink">{row.label}</p>
                    <p className="text-xs text-stone-500 mt-0.5">{row.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="divider" />

      {/* Footer CTA */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-2xl text-ink">Rosterio is ours. See what it does today.</h2>
            <p className="text-stone-600 mt-1 text-sm">It checks every shift against the award rules you set.</p>
          </div>
          <Link to="/rosterio" className="btn-primary shrink-0">
            Explore Rosterio
          </Link>
        </div>
      </div>
    </div>
  )
}
