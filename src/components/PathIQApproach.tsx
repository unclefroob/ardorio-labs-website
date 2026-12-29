import { motion, type Variants, type Easing } from 'framer-motion'

const EASE: Easing = [0.25, 0.1, 0.25, 1]

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
}

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const decisions = [
  {
    title: 'Measuring what fits',
    common:
      'A personality test matched to careers. It’s cheap and quick, and most career tools stop there.',
    call: 'We start with personality, but how someone does the work tells you more. So we made simulations that mark what a student does, even though they take far more work to write and mark.',
  },
  {
    title: 'Marking thousands of answers',
    common:
      'Send every answer to an AI and let it mark everything. It’s simple and works for any task.',
    call: 'AI only marks written answers, and fixed rules score the rest. If the AI is slow or fails, the student still gets a result, and the running cost stays down.',
  },
  {
    title: 'Defining a good answer',
    common:
      'One marking standard, set by us and used everywhere. It’s consistent and easy to look after.',
    call: "Each school or university writes its own marking guide, so a teacher’s standard sets the score. A template keeps the guides consistent.",
  },
  {
    title: 'Running the business',
    common: 'Buy a CRM like HubSpot and run it next to the product.',
    call: 'Trials, schools and course lists were too tied up with the product for a general CRM. We made one inside the platform, so leads, billing and content are all in one place.',
  },
]

export default function PathIQApproach() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
    >
      {decisions.map((d) => (
        <motion.div
          key={d.title}
          variants={item}
          className="py-8 border-b border-cream-300 grid grid-cols-1 lg:grid-cols-12 gap-6"
        >
          <div className="lg:col-span-4 flex items-start gap-4">
            <h3 className="font-serif text-xl text-ink leading-tight">{d.title}</h3>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-dashed border-cream-400 p-4">
              <p className="label text-stone-400 mb-1.5">What most would do</p>
              <p className="text-sm text-stone-500 leading-relaxed">{d.common}</p>
            </div>
            <div className="rounded-xl border border-cream-300 bg-cream-100 p-4">
              <p className="label text-stone-500 mb-1.5">What we did</p>
              <p className="text-sm text-ink leading-relaxed">{d.call}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  )
}
