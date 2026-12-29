import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowLeft } from 'lucide-react'
import SEO from '../../components/SEO'
import { JsonLd } from '../../site/JsonLd'
import { breadcrumbSchema } from '../../site/schema'
import PathIQEvalFlow from '../../components/PathIQEvalFlow'
import PathIQProductMap from '../../components/PathIQProductMap'
import PathIQMarkets from '../../components/PathIQMarkets'
import PathIQApproach from '../../components/PathIQApproach'

const scope = [
  'Product strategy and roadmap',
  'Design and engineering of the whole platform',
  'The app students use',
  'Internal CRM and sales pipeline',
  'A portal for managing schools and universities',
  'AI marking for simulations',
  'Personality and career matching',
  'Billing, payments, and communications',
  'Setup for each school and university',
  'Launch planning and launch',
]

const productFeatures = [
  {
    title: 'A profile that actually fits',
    body: `Most career tools ask students what they want. PathIQ’s quiz looks at how they like to work and learn, what motivates them and how they are around people. It gives each student a main type, and sometimes a second one, from a list of twelve that includes Analyst, Builder, Creator, Organiser, Communicator, Supporter, Leader, Explorer, Innovator, Strategist, Technician and Advisor.`,
  },
  {
    title: 'Careers matched to how they did',
    body: `Liking the sound of a job doesn’t tell you much. PathIQ ranks careers by personality and by how the student did in the simulations, and the list gets more accurate the more they try.`,
  },
  {
    title: 'Degrees they can actually apply for',
    body: `Each career links to degrees, ranked by how well they suit the student’s results. Schools and universities choose which degrees appear, so students only see ones open to them. Universities get to meet students who suit their courses before they’ve applied.`,
  },
]

export default function PathIQCaseStudy() {
  return (
    <div className="pt-14">
      <SEO
        title="How We Built the PathIQ Career Platform"
        description="How Ardorio took PathIQ from a founder’s idea to a live career platform for Australian students, schools and universities, with AI marking and its own CRM."
        canonical="/work/pathiq"
        type="article"
      />
      <JsonLd data={[breadcrumbSchema({ name: 'PathIQ', path: '/work/pathiq' })]} />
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
              <span className="label">Live at pathiq.com.au</span>
            </div>
            <h1 className="font-serif text-5xl sm:text-6xl text-ink leading-tight">
              PathIQ
            </h1>
            <p className="text-stone-500 text-sm mt-2">
              Career exploration platform for students, schools, and universities
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-col gap-4">
            <p className="text-stone-600 leading-relaxed">
              A founder came to us with an idea. We turned it into PathIQ, where students try careers out before choosing one, and made the CRM the team uses to run the platform and their sales.
            </p>
            <a
              href="https://pathiq.com.au"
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

      {/* One idea, two products */}
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="mb-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <h2 className="font-serif text-3xl text-ink lg:col-span-5">
            One idea,<br />
            <em>two products.</em>
          </h2>
          <p className="text-stone-600 leading-relaxed lg:col-span-6">
            A founder came to us with an idea. We built the product students use, and the internal CRM the team runs it on, which covers content, schools and universities, and sales.
          </p>
        </div>
        <PathIQProductMap />
      </div>

      <div className="divider" />

      {/* How we got here */}
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="mb-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <h2 className="font-serif text-3xl text-ink lg:col-span-5">
            How we<br />
            <em>got here.</em>
          </h2>
          <p className="text-stone-600 leading-relaxed lg:col-span-6">
            Getting from an idea to a product takes a lot of decisions. These are the four that shaped PathIQ, and what most people would have done instead.
          </p>
        </div>
        <PathIQApproach />
      </div>

      <div className="divider" />

      {/* What it is */}
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="mb-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-5">
            <p className="label mb-4">The product</p>
            <h2 className="font-serif text-3xl text-ink">
              Career discovery,<br />
              <em>done properly.</em>
            </h2>
          </div>
          <p className="text-stone-600 leading-relaxed lg:col-span-6">
            Students spend a day in the job instead of reading about it. One platform serves students, schools and universities, each with their own careers, degrees and settings.
          </p>
        </div>
        <PathIQMarkets />
      </div>

      <div className="divider" />

      {/* Product features */}
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="mb-12">
          <p className="label mb-4">What students get</p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <h2 className="font-serif text-3xl text-ink lg:col-span-5">
              From personality<br />
              <em>to a clear path forward.</em>
            </h2>
            <p className="text-stone-600 leading-relaxed lg:col-span-6">
              PathIQ shows students which careers suit them and which degree gets them there, based on how they did when they tried the work.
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

      {/* AI section */}
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="mb-12">
          <p className="label mb-4">How marking works</p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <h2 className="font-serif text-3xl text-ink lg:col-span-5">
              What happens to<br />
              <em>one answer.</em>
            </h2>
            <p className="text-stone-600 leading-relaxed lg:col-span-6">
              Written answers go to Claude, which marks them against the school’s or university’s own standard. Answers with a right or wrong, like multiple choice, are scored by fixed rules.
            </p>
          </div>
        </div>

        <PathIQEvalFlow />

        {/* The rubric */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="label mb-3">The marking guide</p>
            <h3 className="font-serif text-2xl text-ink leading-tight">
              The school decides<br />
              <em>what good looks like.</em>
            </h3>
          </div>
          <div className="lg:col-span-7">
            <p className="text-stone-600 leading-relaxed text-sm mb-6">
              Staff at the school or university write down what a strong answer looks like, and can change it whenever they like without asking us. Claude reads that guide with the task and the scenario, so every student is marked against the same standard.
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-xs font-mono text-stone-600">
              <span className="px-3 py-2 rounded-lg bg-cream-200 text-center">Staff write the guide</span>
              <span className="text-cream-400 text-center sm:px-1" aria-hidden>→</span>
              <span className="px-3 py-2 rounded-lg bg-cream-200 text-center">Claude reads it with the task</span>
              <span className="text-cream-400 text-center sm:px-1" aria-hidden>→</span>
              <span className="px-3 py-2 rounded-lg bg-cream-200 text-center">Every answer is marked against it</span>
            </div>
          </div>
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
              Two products for three kinds of customer, made by one team.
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

      {/* Simulations explained */}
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
                Spend a day<br />on the job.
              </h2>
              <p className="text-stone-600 leading-relaxed text-sm mb-5">
                Each simulation puts a student in a realistic situation, like a hospital emergency, a design brief, a marketing crisis or a legal case. They make decisions, write responses and do the kind of tasks the job is made of.
              </p>
              <p className="text-stone-600 leading-relaxed text-sm">
                When they finish, they find out how they did, which is often different from what they expected. That gives them something better than a guess when they choose what to study.
              </p>
            </div>
            <div className="space-y-4">
              {[
                { step: '01', label: 'Personality assessment', detail: 'Understand your strengths and working style' },
                { step: '02', label: 'Career matches', detail: 'Ranked by how well they suit you' },
                { step: '03', label: 'Choose a simulation', detail: 'Experience the job before you commit to it' },
                { step: '04', label: 'Feedback', detail: 'Personal feedback within seconds of finishing' },
                { step: '05', label: 'Results and degrees', detail: 'Matched degree programmes based on how you performed' },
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

      {/* Testimonial */}
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="p-8 bg-cream-200 rounded-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="font-serif text-4xl text-cream-400 leading-none mb-3 select-none">"</p>
              <p className="text-stone-700 italic leading-relaxed">
                Working with Ryan and Jansen from Ardorio has been a game changer for bringing PathIQ to life. From day one, they've gone above and beyond, not just executing on ideas, but genuinely investing in the vision behind PathIQ. Their ability to translate concepts into practical, scalable solutions has been outstanding, and they've consistently delivered with speed, clarity, and professionalism.
              </p>
              <p className="text-stone-700 italic leading-relaxed mt-4">
                What's stood out most is their collaborative approach. Ryan and Jansen don't just "build", they challenge thinking in the right way, offer smart recommendations, and make the entire process feel seamless. They've been an extension of our team throughout, and their support has been instrumental in turning PathIQ from an idea into a real, functioning product.
              </p>
            </div>
            <div className="lg:col-span-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-cream-300 flex items-center justify-center shrink-0">
                <span className="font-mono text-xs text-stone-600">PQ</span>
              </div>
              <div>
                <p className="text-sm font-medium text-stone-800">Calum Batey</p>
                <p className="text-xs text-stone-500">Founder, PathIQ</p>
                <a
                  href="https://pathiq.com.au"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-stone-500 hover:text-ink transition-colors"
                >
                  pathiq.com.au ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="divider" />

      {/* Footer CTA */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-2xl text-ink">Got something to build?</h2>
            <p className="text-stone-600 mt-1 text-sm">Tell us who it's for and what it should do.</p>
          </div>
          <Link to="/contact" className="btn-primary shrink-0">
            Get in touch
          </Link>
        </div>
      </div>
    </div>
  )
}
