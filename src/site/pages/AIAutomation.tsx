import {
  Actions,
  Button,
  CompareTable,
  Figure,
  Hero,
  IconItem,
  Item,
  ListColumn,
  MoreLink,
  PauseButton,
  Question,
  Questions,
  Section,
  SitePage,
  Talk,
} from '../components'

const steps = [
  ['An email arrives', '“Can you quote 40 chairs for a March event?”'],
  ['AI reads it', 'Quote request, 40 chairs, March'],
  ['It drafts the reply', 'Using your price list and past quotes'],
  ['A person checks it', 'Priya changes one line and sends it'],
]

export default function AIAutomation() {
  return (
    <SitePage page="AIAutomation">
      <Hero
        title="AI automation for the jobs nobody wants"
        kicker="AI automation for small business in Australia"
        intro="It reads, sorts, drafts and files, inside the systems you already use, and a person checks anything that matters."
      >
        <Actions>
          <Button href="#talk">Tell us the job</Button>
          <Button href="#examples" outline>
            See examples
          </Button>
        </Actions>
      </Hero>
      <section className="wrap" style={{ paddingBottom: 110 }}>
        <Figure>
          <div className="caption" style={{ marginBottom: 18 }}>
            One quote request, start to finish (made-up example)
          </div>
          <div className="cols-4" style={{ gap: 14 }}>
            {steps.map(([title, text], i) => (
              <div
                key={title}
                className={`chip lights-${[2, 12, 22, 32][i]}`}
                style={{ background: i === 3 ? '#5A1FC0' : undefined, padding: 20 }}
              >
                {title}
                <div style={{ fontWeight: 400, color: '#D6CDE2', marginTop: 6 }}>{text}</div>
              </div>
            ))}
          </div>
        </Figure>
        <PauseButton />
      </section>
      <Section
        id="examples"
        title="AI automation examples"
        intro="These are the sorts of jobs it suits, because there’s a lot of reading or typing and a person can check the result quickly."
        tint
      >
        <CompareTable
          columns={['', 'What AI does', 'What stays with you']}
          rows={[
            [
              'Enquiries',
              'Sorts them, finds the details and drafts a reply',
              'Reading it and pressing send',
            ],
            [
              'Invoices and PDFs',
              'Pulls out names, dates and amounts',
              'Approving anything unusual',
            ],
            [
              'Meeting and call notes',
              'Writes them up and lists the follow-ups',
              'Correcting what it misheard',
            ],
            [
              'Staff questions',
              'Answers from your policies and shows the page',
              'Keeping the policies up to date',
            ],
            [
              'CRM updates',
              'Fills in records after a call or an email',
              'Deciding what to do next',
            ],
            [
              'Marking against a guide',
              'Scores written answers the way you’ve set out',
              'Writing the guide and checking samples',
            ],
          ]}
        />
      </Section>
      <Section title="What to automate, and what to leave alone">
        <div className="cols-2" style={{ alignItems: 'start' }}>
          <ListColumn title="Good jobs for AI">
            <li>It happens every day and follows a pattern</li>
            <li>A mistake is easy to spot and cheap to fix</li>
            <li>The information is already written down somewhere</li>
          </ListColumn>
          <ListColumn title="Keep a person on it" blue>
            <li>Hiring, firing, pay and complaints</li>
            <li>Legal, medical or safety decisions</li>
            <li>Anything you couldn’t explain to a customer</li>
          </ListColumn>
        </div>
      </Section>
      <Section
        title="What we can make"
        intro="You can own what we make, or start with less up front and pay monthly. It works with the software you already have, and we can replace the parts that don’t."
        tint
      >
        <div className="cols-3">
          <IconItem icon="ask" title="Answers from your documents">
            Staff ask in plain words and get an answer with a link to the source. This is often
            called RAG.
          </IconItem>
          <IconItem icon="look" title="Search that understands">
            Finds the right record even when the words don’t match exactly.
          </IconItem>
          <IconItem icon="loop" title="AI agents">
            Carry out several steps across your tools, with limits you set.
          </IconItem>
          <IconItem icon="doc" title="Document reading">
            Turns PDFs, emails and messy files into information you can search and sort.
          </IconItem>
          <IconItem icon="test" title="Consistent marking">
            Scores open-ended work against your own standard, like the written answers in PathIQ.
          </IconItem>
          <IconItem icon="plug" title="Joined-up systems">
            Moves details between your CRM, email and accounting so nobody types them twice.
          </IconItem>
        </div>
      </Section>
      <Section title="How we start">
        <div className="cols-4">
          <Item title="Find the gaps" number={1}>
            We sit with your team and look for the job worth fixing. If you already know, we skip
            this.
          </Item>
          <Item title="Agree the plan" number={2}>
            You get a plan with results we can measure, and you can take it to anyone.
          </Item>
          <Item title="Build and connect" number={3}>
            We test it on your real work and agree what a person has to approve.
          </Item>
          <Item title="Train your team" number={4}>
            Your staff learn to run it, including what not to put into it.
          </Item>
        </div>
        <div style={{ marginTop: 36 }}>
          <MoreLink href="/services/training">See our AI training</MoreLink>
        </div>
      </Section>
      <Questions title="Questions about AI automation">
        <Question q="What is AI automation?" open>
          Ordinary automation follows fixed rules, like sending a receipt after a payment. AI
          automation also handles messy things such as emails, documents and speech, then passes the
          result to your other systems.
        </Question>
        <Question q="Is our information safe?">
          It depends on which AI service is used and how it’s set up. Before anything is connected
          we agree what it can see, where the information goes and how long it’s kept.
        </Question>
        <Question q="Do we need new software?">
          Usually not. Most of the work is connecting AI to the email, CRM and accounting you
          already have.
        </Question>
        <Question q="What if the AI gets it wrong?">
          It will sometimes, so we plan for it. Anything that goes to a customer or moves money
          waits for a person until you’re comfortable.
        </Question>
        <Question q="Can’t we just use ChatGPT or Copilot?">
          For many jobs, yes, and some training might be all you need. It’s worth making something
          when people are copying and pasting between it and your systems all day.
        </Question>
      </Questions>
      <Talk
        title="What’s eating your week?"
        text="Tell us the job, how often it comes up and who does it now."
      >
        <Button href="/contact">Tell us the job</Button>
        <Button href="/contact?type=call" outline>
          Book a call
        </Button>
      </Talk>
    </SitePage>
  )
}
