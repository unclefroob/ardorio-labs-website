import {
  Actions,
  Button,
  CompareTable,
  Figure,
  Hero,
  IconItem,
  Item,
  PauseButton,
  Question,
  Questions,
  Section,
  SitePage,
  Talk,
} from '../components'

const tiles = [
  ['Your next shift', 'Today, 10am to 6pm'],
  ['Leave', '8 days left'],
  ['Forms', '1 waiting on you'],
  ['News', 'Easter trading hours'],
]

export default function StaffApps() {
  return (
    <SitePage page="StaffApps">
      <Hero
        title="One staff app instead of nine logins"
        kicker="Custom staff apps and company intranets"
        intro="Rosters, leave, forms, policies and news in one place, on a phone or a computer."
        note="We’re doing this with Ritchies now, for the apps that run their stores."
      >
        <Actions>
          <Button href="#talk">Talk about a staff app</Button>
          <Button href="#compare" outline>
            Compare your options
          </Button>
        </Actions>
      </Hero>
      <section className="wrap" style={{ paddingBottom: 110 }}>
        <Figure>
          <div className="split-5-7" style={{ gap: 32 }}>
            <div>
              <div className="caption" style={{ marginBottom: 16 }}>
                Where staff look now
              </div>
              <div style={{ display: 'grid', gap: 10 }}>
                {[
                  'The noticeboard',
                  'Three group chats',
                  'A shared drive',
                  'Whoever’s on shift',
                ].map((x) => (
                  <div key={x} className="chip">
                    {x}
                  </div>
                ))}
              </div>
            </div>
            <div className="panel" style={{ padding: 24, background: '#0B0713' }}>
              <div className="display size-m">Morning, Sarah</div>
              <div className="caption" style={{ margin: '4px 0 18px' }}>
                Example with made-up data
              </div>
              <div
                style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: 10 }}
              >
                {tiles.map(([title, text], i) => (
                  <div key={title} className={`chip lights-${[2, 7, 12, 17][i]}`}>
                    {title}
                    <div className="caption">{text}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Figure>
        <PauseButton />
      </section>
      <Section title="What goes in a staff app or intranet" tint>
        <div className="cols-3">
          <IconItem icon="clock" title="Shifts and leave">
            See the roster, ask for time off and check what’s left.
          </IconItem>
          <IconItem icon="doc" title="Policies people can find">
            Search the handbook, or ask a question and get the answer with the page it came from.
          </IconItem>
          <IconItem icon="pen" title="Forms and approvals">
            Incidents, expenses and requests go to the right manager without being chased.
          </IconItem>
          <IconItem icon="talk" title="Company news">
            Send it to one store, one team or everyone, and see who’s read it.
          </IconItem>
          <IconItem icon="grid" title="Links to your other tools">
            One place to open what each role uses, with a single sign-in where your systems allow
            it.
          </IconItem>
          <IconItem icon="key" title="The right access">
            A casual, a store manager and head office each see their own version.
          </IconItem>
        </div>
      </Section>
      <Section
        id="compare"
        title="Intranet software, SharePoint or your own?"
        intro="Plenty of businesses should buy one. It comes down to how unusual your needs are and who has to use it."
      >
        <CompareTable
          columns={['', 'Suits you when', 'Watch for']}
          rows={[
            [
              'Ready-made intranet',
              'You mostly need news, documents and a staff directory',
              'Paying for each person, including casuals who open it twice a month',
            ],
            [
              'SharePoint',
              'Your staff already work in Microsoft 365 all day',
              'People on the floor who don’t have a work email or a computer',
            ],
            [
              'Your own staff app',
              'You want rosters, forms and your other systems in the same place',
              'It takes longer to set up, and someone has to look after it',
            ],
          ]}
        />
      </Section>
      <Section title="Getting people to open it" tint>
        <div className="cols-3">
          <Item title="Start with something they need" number={1}>
            Put the roster or payslips in first, because nobody opens an app for the news.
          </Item>
          <Item title="Try it in one team" number={2}>
            A single store or office will tell you what’s confusing before everyone sees it.
          </Item>
          <Item title="Turn the old way off" number={3}>
            If the paper form still works, people will keep using the paper form.
          </Item>
        </div>
      </Section>
      <Questions title="Questions about staff apps and intranets" plain>
        <Question q="What’s the difference between an intranet and a staff app?" open>
          An intranet is a private website for your staff, usually for news and documents. A staff
          app does the same on a phone and tends to include jobs like shifts, leave and forms. One
          system can be both.
        </Question>
        <Question q="Is an intranet worth it for a small business?">
          If everyone sits in one room, probably not. It starts to pay off when you have several
          sites, casual staff, or the same questions coming up every week.
        </Question>
        <Question q="Can it connect to our payroll or rostering?">
          Usually, if those systems let other software connect to them. We check that before we
          agree what to make.
        </Question>
        <Question q="Do staff need a work email?">
          No. People can sign in with a phone number or a staff number if you’d rather.
        </Question>
      </Questions>
      <Talk
        title="What do your staff keep asking?"
        text="Tell us the question managers answer every day, and how many people you have."
      >
        <Button href="/contact">Talk about a staff app</Button>
        <Button href="/contact?type=call" outline>
          Book a call
        </Button>
      </Talk>
    </SitePage>
  )
}
