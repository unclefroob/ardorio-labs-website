import {
  Actions,
  Button,
  CompareTable,
  Figure,
  Hero,
  MoreLink,
  PauseButton,
  Question,
  Questions,
  Section,
  SitePage,
  Source,
  Talk,
} from '../components'
import WaitlistForm from '../WaitlistForm'

const SWA =
  'https://www.safeworkaustralia.gov.au/safety-topic/managing-health-and-safety/mental-health/psychosocial-hazards'
const COMCARE = 'https://www.comcare.gov.au/safe-healthy-work/prevent-harm/psychosocial-hazards'

const groups: [string, string[]][] = [
  [
    'The work',
    ['Job demands', 'Low job control', 'Lack of role clarity', 'Traumatic events or material'],
  ],
  [
    'How it’s run',
    ['Poor support', 'Poor change management', 'Reward and recognition', 'Organisational justice'],
  ],
  ['The place', ['Remote or isolated work', 'Poor physical environment']],
  ['The people', ['Violence and aggression', 'Bullying', 'Harassment', 'Conflict']],
]

export default function Hazards() {
  return (
    <SitePage page="Hazards">
      <Hero
        title="Psychosocial hazards, with examples"
        kicker="Psychosocial hazards list for Australia"
        intro="Safe Work Australia lists 14 common psychosocial hazards. Here’s what each one looks like on an ordinary day at work."
        note="Checked against official sources on 29 December 2026. This is general information and not legal advice. We make Advanta HR."
      >
        <Actions>
          <Button href="#list">See the list</Button>
          <Button href="/advanta-hr/psychosocial-risk-register-template" outline>
            Get the free register
          </Button>
        </Actions>
      </Hero>
      <section className="wrap" style={{ paddingBottom: 110 }}>
        <Figure>
          <div className="cols-4" style={{ gap: 18 }}>
            {groups.map(([group, names], i) => (
              <div key={group}>
                <h2 className="display size-m" style={{ marginBottom: 14 }}>
                  {group}
                </h2>
                <div style={{ display: 'grid', gap: 10 }}>
                  {names.map((n) => (
                    <div key={n} className={`chip lights-${[2, 12, 22, 32][i]}`}>
                      {n}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="caption" style={{ marginTop: 18 }}>
            We grouped them this way to make the list easier to scan.
          </div>
        </Figure>
        <PauseButton />
      </section>
      <Section
        title="What is a psychosocial hazard?"
        intro={
          <>
            It’s something about work that could harm someone’s mental health. It can come from how
            work is designed or managed, the place, the equipment, or how people treat each other.{' '}
            <Source href={SWA}>Safe Work Australia</Source> says some of these hazards become a
            problem when they’re severe, go on for a long time or happen often, so one busy Friday
            isn’t the same as a busy year.
          </>
        }
        tint
      >
        <MoreLink href="/advanta-hr/psychosocial-regulations-victoria">
          What Victorian employers have to do
        </MoreLink>
      </Section>
      <Section
        id="list"
        title="The 14 hazards, with a workplace example"
        intro={
          <>
            The hazards come from <Source href={SWA}>Safe Work Australia</Source> and its{' '}
            <Source href="https://www.safeworkaustralia.gov.au/doc/model-code-practice-managing-psychosocial-hazards-work">
              model Code of Practice
            </Source>
            . The examples and first steps are ours, and the list isn’t meant to be complete.
          </>
        }
      >
        <CompareTable
          columns={['Hazard', 'What it can look like', 'Something to look at first']}
          rows={[
            [
              'Job demands',
              'Two people doing the work of four since a resignation, or long nights with nothing to do',
              'Workloads, deadlines and unfilled roles',
            ],
            [
              'Low job control',
              'A team leader who has to ask permission to reorder printer paper',
              'Which decisions staff could make themselves',
            ],
            [
              'Poor support',
              'A new starter alone on a late shift with nobody to ring',
              'Who’s available, and when',
            ],
            [
              'Lack of role clarity',
              'Two managers giving the same person different priorities',
              'Who sets the priorities',
            ],
            [
              'Poor organisational change management',
              'A new system goes live on Monday and training is on Thursday',
              'What people are told, and how early',
            ],
            [
              'Inadequate reward and recognition',
              'One person’s idea is presented as someone else’s',
              'How good work gets noticed',
            ],
            [
              'Poor organisational justice',
              'The same few people always get the good shifts',
              'How decisions are made and explained',
            ],
            [
              'Traumatic events or material',
              'A claims officer reading distressing files all day',
              'How much one person sees, and the support afterwards',
            ],
            [
              'Remote or isolated work',
              'A cleaner alone in an office tower at night',
              'How they’d get help',
            ],
            [
              'Poor physical environment',
              'A call centre so loud people can’t hear the customer',
              'Noise, light, heat and space',
            ],
            [
              'Violence and aggression',
              'A customer shouting at a cashier over a refund',
              'Layout, staffing and when to refuse service',
            ],
            [
              'Bullying',
              'One person is mocked in every team meeting',
              'Safe ways to report it, and what happens next',
            ],
            [
              'Harassment, including sexual and gender-based harassment',
              'Repeated comments about a colleague’s body',
              'Reporting that doesn’t go through the person involved',
            ],
            [
              'Conflict or poor workplace relationships',
              'Two teams who’ve stopped speaking to each other',
              'What they’re competing over',
            ],
          ]}
        />
      </Section>
      <Section
        title="Three more on the Commonwealth list"
        intro={
          <>
            The{' '}
            <Source href="https://www.legislation.gov.au/F2024L01380/latest/text">
              Commonwealth Code
            </Source>{' '}
            covers workplaces under Commonwealth work health and safety law, and adds these.
          </>
        }
        tint
      >
        <CompareTable
          columns={['Hazard', 'What it can look like', 'Something to look at first']}
          rows={[
            [
              'Fatigue',
              <>
                Finishing at midnight and starting again at 6am (
                <Source href={`${COMCARE}/fatigue`}>Comcare on fatigue</Source>)
              </>,
              'Time between shifts',
            ],
            [
              'Job insecurity',
              <>
                A fifth short contract in a row (
                <Source href={`${COMCARE}/job-insecurity`}>Comcare on job insecurity</Source>)
              </>,
              'What people can be told, and when',
            ],
            [
              'Intrusive surveillance',
              <>
                Software counting every keystroke (
                <Source href={`${COMCARE}/intrusive-surveillance`}>Comcare on surveillance</Source>)
              </>,
              'Whether you need to collect it at all',
            ],
          ]}
        />
      </Section>
      <Section
        title="Hazards add up"
        intro="A heavy workload is easier to cope with when your manager helps and you can choose the order you do things in. Take away the support and the choice, and the same workload can do real harm. That’s why it’s worth looking at them together."
      >
        <MoreLink href="/advanta-hr/pulse-survey-questions">
          Questions that help you find them
        </MoreLink>
      </Section>
      <Questions title="Questions about psychosocial hazards">
        <Question q="What are the most common psychosocial hazards?" open>
          Safe Work Australia’s list of 14 is the usual starting point. Which ones matter most
          depends on your workplace, so ask the people doing the work.
        </Question>
        <Question q="What’s the difference between a hazard and a risk?">
          The hazard is the thing that could cause harm, like constant abuse from customers. The
          risk is how likely the harm is and how bad it could be.
        </Question>
        <Question q="Is stress a psychosocial hazard?">
          Stress is how someone reacts to a hazard. The hazard is what’s behind it, such as the
          workload or the way a change was handled.
        </Question>
        <Question q="Who has to manage them?">
          Employers and other businesses with duties under work health and safety law. The rules
          differ between states and territories, so check with your own regulator.
        </Question>
      </Questions>
      <Talk
        title="Hear when Advanta HR launches"
        text="Short surveys show which teams are under strain, with a record of each hazard and what was done about it."
      >
        <WaitlistForm />
      </Talk>
    </SitePage>
  )
}
