import {
  Actions,
  Button,
  CompareTable,
  Figure,
  Hero,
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

const factors: [string, number, string][] = [
  ['Rules and exceptions', 92, 'lights-2'],
  ['Systems it connects to', 78, 'lights-7'],
  ['Kinds of user', 62, 'lights-12'],
  ['Moving old data', 50, 'lights-17'],
  ['Number of screens', 34, 'lights-22'],
]

export default function SoftwareCost() {
  return (
    <SitePage page="SoftwareCost">
      <Hero
        title="How much does custom software cost?"
        kicker="A guide for Australian businesses"
        intro="It depends mostly on how many rules it has to follow and what it has to connect to. Here’s how to work out where yours sits."
        note="We make custom software and quote each job after we understand it, so you won’t find a price list here."
      >
        <Actions>
          <Button href="#factors">What affects the price</Button>
          <Button href="#quotes" outline>
            How to compare quotes
          </Button>
        </Actions>
      </Hero>
      <section className="wrap" style={{ paddingBottom: 110 }}>
        <Figure>
          <h2 className="display size-m">What tends to move the price most</h2>
          <div className="caption" style={{ margin: '4px 0 24px' }}>
            Our view of a typical business system, as a rough order and not a measurement
          </div>
          <div style={{ display: 'grid', gap: 16 }}>
            {factors.map(([name, width, lights]) => (
              <div key={name} className={lights}>
                <div style={{ marginBottom: 7, fontWeight: 500 }}>{name}</div>
                <div
                  style={{
                    width: `${width}%`,
                    height: 14,
                    borderRadius: 14,
                    background: 'linear-gradient(90deg,#863BFF,#47BFFF)',
                  }}
                />
              </div>
            ))}
          </div>
        </Figure>
        <PauseButton />
      </section>
      <Section id="factors" title="What pushes the cost up or down" tint>
        <CompareTable
          columns={['', 'Costs less', 'Costs more']}
          rows={[
            ['Rules', 'The same steps every time', 'Exceptions, approvals and special cases'],
            [
              'People using it',
              'One team who all do the same job',
              'Staff, managers and customers with different access',
            ],
            [
              'Connections',
              'It works alone, or with one modern system',
              'Several systems, or an old one with no way in',
            ],
            ['Your data', 'One tidy list', 'Years of records in different formats'],
            [
              'Devices',
              'A website that works on phones',
              'Separate iPhone and Android apps, or working offline',
            ],
            [
              'AI',
              'Drafts that a person checks',
              'Decisions it makes alone, which need far more testing',
            ],
            [
              'Security',
              'Everyday business information',
              'Health, financial or children’s information',
            ],
          ]}
        />
      </Section>
      <Section title="Three ways to pay for it">
        <div className="cols-3">
          <Item title="Fixed price">
            You agree what’s being made and what it costs. It’s predictable, but changing your mind
            halfway means a new price.
          </Item>
          <Item title="By the hour or day">
            Flexible when you’re still working it out. Ask for a limit, and a running total you can
            see.
          </Item>
          <Item title="Less up front, then monthly">
            Easier on cash flow. Check who owns the software and what happens if you stop paying.
          </Item>
        </div>
        <p className="copy" style={{ marginTop: 40 }}>
          We offer the first and the last. If you pay for the build you own it, including the code,
          and if you subscribe we keep ownership and look after it.
        </p>
      </Section>
      <Section
        id="quotes"
        title="How to compare two software quotes"
        intro="When one quote is several times the other, they’re usually for different things. Ask both companies these."
        tint
      >
        <div className="cols-2" style={{ alignItems: 'start' }}>
          <ListColumn title="Is it in the price?">
            <li>Design, testing and moving your data across</li>
            <li>Training, and fixes after it goes live</li>
            <li>Hosting, and any software it relies on</li>
            <li>GST</li>
          </ListColumn>
          <ListColumn title="What happens later?" blue>
            <li>What does a change cost once it’s running?</li>
            <li>Who fixes it, and how quickly?</li>
            <li>Do you own the code, and can someone else take over?</li>
            <li>What does it cost each month if nothing changes?</li>
          </ListColumn>
        </div>
      </Section>
      <Section title="How to spend less without regretting it">
        <div className="cols-4">
          <Item title="Fix one job first" number={1}>
            Pick the part that costs you the most time and leave the rest for later.
          </Item>
          <Item title="Keep what works" number={2}>
            Connecting to your accounting software is cheaper than replacing it.
          </Item>
          <Item title="Tidy your data" number={3}>
            Removing duplicates before you start is work you can do yourselves.
          </Item>
          <Item title="Choose one decision-maker" number={4}>
            Waiting on five people for every answer makes any project cost more.
          </Item>
        </div>
        <div style={{ marginTop: 36 }}>
          <MoreLink href="/guides/custom-software-vs-off-the-shelf">
            Check whether you should buy something instead
          </MoreLink>
        </div>
      </Section>
      <Questions title="Questions about software costs">
        <Question q="Why won’t software companies give a price up front?" open>
          Because “a CRM” can mean four screens or four hundred. A company that names a figure
          before asking about your rules, data and other systems is guessing, and you usually pay
          for the guess later.
        </Question>
        <Question q="How much does a custom CRM cost?">
          The same things decide it. The number of steps in your sales process, the systems it talks
          to and the state of your current records matter more than how many people use it.
        </Question>
        <Question q="What does it cost to run afterwards?">
          Expect hosting, security updates and small changes for as long as you use it. Ask for the
          yearly figure alongside the price to make it.
        </Question>
        <Question q="Is custom cheaper than paying per user?">
          Sometimes. Add up what you pay per person over five years, including the add-ons, then
          compare it with the price to make and run your own over the same time.
        </Question>
      </Questions>
      <Talk
        title="Want a price for yours?"
        text="Tell us the job, who does it and what it has to connect to. We’ll ask a few questions, then put a price in writing."
      >
        <Button href="/contact">Ask for a price</Button>
        <Button href="/guides/how-to-choose-a-software-development-company" outline>
          How to choose a company
        </Button>
      </Talk>
    </SitePage>
  )
}
