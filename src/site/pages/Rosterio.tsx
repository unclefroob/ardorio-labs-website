import {
  Actions,
  Button,
  Figure,
  Hero,
  IconItem,
  Item,
  PauseButton,
  Question,
  Questions,
  Screenshot,
  Talk,
  Timeline,
  SitePage,
} from '../components'

export default function Rosterio() {
  return (
    <SitePage page="Rosterio">
      <Hero
        title="Fix the shift before it hits payroll"
        kicker="Rosterio, rostering software with award interpretation"
        intro="Rosters, clock-ins, leave and timesheets, with every shift checked against your award or agreement, the way you read it."
        note="Rule checks are on the Complete plan. You’ll need a card to start, and nothing is charged until the trial ends."
      >
        <Actions>
          <Button href="https://rosterio.app">Start a 30-day trial</Button>
          <Button href="#talk" outline>
            Book a demo
          </Button>
        </Actions>
      </Hero>
      <section className="wrap" style={{ paddingBottom: 110 }}>
        <Screenshot
          src="/site/roster-week.webp"
          alt="A week in Rosterio showing 73 shifts, the cost for the week, and one shift flagged because it needs a meal break"
          maxHeight={680}
        />
      </section>
      <section className="tint">
        <div className="wrap band">
          <div className="split-5-7">
            <div className="stack">
              <h2 className="display size-l">See what’s wrong and who could take the shift</h2>
              <p className="copy">
                You get the rule, the clause and a list of people who are free, not on leave and
                under their hours. Swap someone in, or leave it as it is.
              </p>
              <p className="copy">
                If it’s missing something, like break times, it says it couldn’t check.
              </p>
            </div>
            <Figure>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 12,
                  marginBottom: 20,
                }}
              >
                <span style={{ fontWeight: 600, fontSize: 18 }}>This week</span>
                <span className="caption">Example with made-up data</span>
              </div>
              <div
                className="week-grid"
                style={{ display: 'grid', gridTemplateColumns: 'var(--c)', gap: 12 }}
              >
                <div className="caption" />
                <div className="caption desktop-cell">Thu</div>
                <div className="caption desktop-cell">Fri</div>
                <div className="caption">Sat</div>
                <div style={{ fontWeight: 600, fontSize: 17, alignSelf: 'center' }}>Kiri</div>
                <div
                  className="desktop-cell"
                  style={{
                    height: 62,
                    borderRadius: 10,
                    background: '#2A2140',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 15,
                  }}
                >
                  10 to 4
                </div>
                <div
                  className="desktop-cell"
                  style={{
                    height: 62,
                    borderRadius: 10,
                    background: '#2A2140',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 15,
                  }}
                >
                  10 to 4
                </div>
                <div
                  className="shift-move"
                  style={{
                    height: 62,
                    borderRadius: 10,
                    border: '2px solid #FFC766',
                    background: '#6B4412',
                    position: 'relative',
                    fontWeight: 600,
                    fontSize: 15,
                  }}
                >
                  <span
                    className="before-swap"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      textAlign: 'center',
                    }}
                  >
                    6th day in 7
                  </span>
                  <span
                    className="after-swap"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                    aria-hidden="true"
                  >
                    10 to 4
                  </span>
                </div>
                <div style={{ fontWeight: 600, fontSize: 17, alignSelf: 'center' }}>Bea</div>
                <div
                  className="desktop-cell"
                  style={{
                    height: 62,
                    borderRadius: 10,
                    border: '1px dashed rgba(201,169,255,.2)',
                  }}
                />
                <div
                  className="desktop-cell"
                  style={{
                    height: 62,
                    borderRadius: 10,
                    background: '#2A2140',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 15,
                  }}
                >
                  9 to 2
                </div>
                <div
                  style={{
                    height: 62,
                    borderRadius: 10,
                    border: '1px dashed rgba(201,169,255,.35)',
                  }}
                />
              </div>
              <div
                style={{
                  position: 'relative',
                  marginTop: 20,
                  background: '#0B0713',
                  borderRadius: 12,
                  padding: '16px 18px',
                  fontSize: 16,
                  minHeight: 74,
                }}
              >
                <span className="before-swap" style={{ display: 'block' }}>
                  Kiri would be over the days you allow. Bea is free on Saturday.
                </span>
                <span
                  className="after-swap"
                  style={{ position: 'absolute', inset: '16px 18px' }}
                  aria-hidden="true"
                >
                  Bea has the shift, and it fits your rules.
                </span>
              </div>
            </Figure>
          </div>
          <PauseButton />
        </div>
      </section>
      <section className="wrap band">
        <div className="split-7-5">
          <div style={{ maxWidth: 360, width: '100%', justifySelf: 'center' }}>
            <Screenshot
              src="/site/award-flag.webp"
              alt="A flag in Rosterio for someone rostered six days in seven, with three people who could take the shift and the clause it comes from"
            />
          </div>
          <div className="stack first-on-phone">
            <h2 className="display size-l">Award interpretation is your call</h2>
            <p className="copy">
              You decide how each rule is read, and you can change any of them. Rosterio doesn’t
              give legal advice and can’t promise compliance on its own.
            </p>
            <div className="panel" style={{ padding: 26, width: '100%' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 12,
                  marginBottom: 18,
                }}
              >
                <span style={{ fontWeight: 600, fontSize: 18 }}>Your rules</span>
                <span className="caption">Example settings</span>
              </div>
              <div
                className="lights-2"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 16,
                  padding: '16px 0',
                  borderTop: '1px solid rgba(201,169,255,.18)',
                  fontSize: 17,
                }}
              >
                <span>Meal break due after</span>
                <span
                  style={{
                    background: '#33186A',
                    border: '1px solid #A876FF',
                    borderRadius: 999,
                    padding: '8px 16px',
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                  }}
                >
                  5 hours
                </span>
              </div>
              <div
                className="lights-12"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 16,
                  padding: '16px 0',
                  borderTop: '1px solid rgba(201,169,255,.18)',
                  fontSize: 17,
                }}
              >
                <span>Gap between shifts</span>
                <span
                  style={{
                    background: '#33186A',
                    border: '1px solid #A876FF',
                    borderRadius: 999,
                    padding: '8px 16px',
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                  }}
                >
                  10 hours
                </span>
              </div>
              <div
                className="lights-22"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 16,
                  padding: '16px 0',
                  borderTop: '1px solid rgba(201,169,255,.18)',
                  fontSize: 17,
                }}
              >
                <span>Days in a row</span>
                <span
                  style={{
                    background: '#33186A',
                    border: '1px solid #A876FF',
                    borderRadius: 999,
                    padding: '8px 16px',
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                  }}
                >
                  5 at most
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="tint">
        <div className="wrap band">
          <h2 className="display size-l" style={{ marginBottom: 56 }}>
            From Monday’s roster to payday
          </h2>
          <Timeline count={4}>
            <IconItem icon="grid" title="Build the week">
              Drag people on, or let Magic Fill do a first pass. You see the cost and any unfilled
              shifts.
            </IconItem>
            <IconItem icon="phone" title="Publish it">
              Staff get a checked roster on their phones.
            </IconItem>
            <IconItem icon="clock" title="Clock on">
              GPS in the app, or a PIN on a shared iPad. Timesheets get the same checks.
            </IconItem>
            <IconItem icon="doc" title="Run the pay">
              Send it to Xero, or export for MYOB, Employment Hero and others, with the clause
              behind each rate.
            </IconItem>
          </Timeline>
        </div>
      </section>
      <section>
        <div className="wrap band split-5-7">
          <div className="stack">
            <h2 className="display size-l">AI rostering in plain English</h2>
            <p className="copy">
              Connect Claude, ChatGPT or Copilot to ask who’s working, find cover or approve leave.
              Its changes go through the same checks as yours.
            </p>
          </div>
          <div style={{ position: 'relative' }}>
            <div className="glow" aria-hidden="true" />
            <div
              className="panel"
              style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 14 }}
            >
              <div className="caption">Example conversation</div>
              <div
                className="lights-2"
                style={{
                  alignSelf: 'flex-end',
                  maxWidth: '84%',
                  background: '#5A1FC0',
                  borderRadius: '14px 14px 4px 14px',
                  padding: '14px 18px',
                }}
              >
                Kiri’s sick on Saturday. Who can take {'10\u00a0to\u00a04?'}
              </div>
              <div
                className="lights-17"
                style={{
                  alignSelf: 'flex-start',
                  maxWidth: '84%',
                  background: '#221834',
                  borderRadius: '14px 14px 14px 4px',
                  padding: '14px 18px',
                }}
              >
                Bea and Sam are free. Bea has fewer hours this week, at 16.5. Want me to put Bea on?
              </div>
              <div
                className="lights-37"
                style={{
                  alignSelf: 'flex-end',
                  maxWidth: '84%',
                  background: '#5A1FC0',
                  borderRadius: '14px 14px 4px 14px',
                  padding: '14px 18px',
                }}
              >
                Yes, and let them both know.
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="tint">
        <div className="wrap band">
          <h2 className="display size-l" style={{ marginBottom: 18 }}>
            Where the rule checks work
          </h2>
          <p className="copy" style={{ marginBottom: 44 }}>
            For hospitality, retail, aged care and disability, healthcare, and anyone else on
            shifts.
          </p>
          <div className="cols-4">
            <Item title="Australia">Modern awards and your own agreements.</Item>
            <Item title="New Zealand">Minimum wages, holidays, leave and breaks.</Item>
            <Item title="California">Overtime, meal and rest breaks, and local minimum wages.</Item>
            <Item title="New York">State pay rules and New York City’s Fair Workweek.</Item>
          </div>
          <p className="copy" style={{ marginTop: 36 }}>
            The US rules stay off until you switch them on. You can still roster in other states.
          </p>
        </div>
      </section>
      <Questions title="Questions about rostering and awards" plain>
        <Question q="What is award interpretation?" open>
          Working out what a modern award or agreement means for a shift, such as breaks, minimum
          hours and rates. Rosterio uses your reading of each rule and shows the clause.
        </Question>
        <Question q="Can AI do the roster for me?">
          It can do a first pass with Magic Fill, and you can ask Claude, ChatGPT or Copilot for
          changes. You decide what gets published.
        </Question>
        <Question q="Does Rosterio work with Xero?">
          Yes. On the Complete plan, approved timesheets go to Xero Payroll as drafts. There are
          import files for MYOB and Employment Hero too.
        </Question>
      </Questions>
      <Talk
        title="We made this one for ourselves"
        text="We also make CRMs, staff apps, internal tools and full products for clients."
      >
        <Button href="/contact">Talk to us about a build</Button>
        <Button href="/" outline>
          See custom builds
        </Button>
      </Talk>
    </SitePage>
  )
}
