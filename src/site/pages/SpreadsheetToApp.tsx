import {
  Actions,
  Button,
  Figure,
  Hero,
  IconItem,
  Item,
  ListColumn,
  PauseButton,
  Question,
  Questions,
  Section,
  SitePage,
  Talk,
} from '../components'

const sheet = [
  ['Harbour Fitout', '12/3', 'on site??'],
  ['Coastal Dental', '#REF!', 'ask Deb'],
  ['Metro Clinics', '18-Mar', 'invoiced'],
]
const jobs = [
  ['Harbour Fitout', '12 March', 'On site', '#5FE0B0'],
  ['Coastal Dental', '15 March', 'Needs approval', '#FFC766'],
  ['Metro Clinics', '18 March', 'Invoice sent', '#C9A9FF'],
]

export default function SpreadsheetToApp() {
  return (
    <SitePage page="SpreadsheetToApp">
      <Hero
        title="Turn the spreadsheet into an app"
        kicker="Excel and Access to web app conversion"
        intro="Keep what the spreadsheet does well, and lose the broken formulas, the seven versions and the one person who understands it."
      >
        <Actions>
          <Button href="#talk">Show us your spreadsheet</Button>
          <Button href="#ready" outline>
            Is it time?
          </Button>
        </Actions>
      </Hero>
      <section className="wrap" style={{ paddingBottom: 110 }}>
        <Figure bare>
          <div className="cols-2" style={{ gap: 24, position: 'relative' }}>
            <div style={{ background: '#F3F6F1', color: '#1D2B22', borderRadius: 14, padding: 20 }}>
              <div style={{ fontWeight: 600, marginBottom: 14 }}>Jobs FINAL v7.xlsx</div>
              {sheet.map((row) => (
                <div
                  key={row[0]}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1.4fr 1fr 1fr',
                    borderTop: '1px solid #C5D0C6',
                    fontSize: 15,
                  }}
                >
                  {row.map((cell, i) => (
                    <span
                      key={i}
                      style={{
                        padding: '12px 8px',
                        borderLeft: i ? '1px solid #C5D0C6' : undefined,
                        color: cell === '#REF!' ? '#B3261E' : undefined,
                      }}
                    >
                      {cell}
                    </span>
                  ))}
                </div>
              ))}
            </div>
            <div className="panel" style={{ padding: 20 }}>
              <div style={{ fontWeight: 600, marginBottom: 14 }}>Jobs</div>
              {jobs.map(([name, date, status, color], i) => (
                <div
                  key={name}
                  className={`lights-${[7, 17, 27][i]}`}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1.4fr 1fr 1fr',
                    borderTop: '1px solid rgba(201,169,255,.18)',
                    padding: '12px 0',
                    fontSize: 15,
                    gap: 8,
                  }}
                >
                  <span>{name}</span>
                  <span style={{ color: '#BDB3CC' }}>{date}</span>
                  <span style={{ color }}>{status}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="caption" style={{ marginTop: 14, textAlign: 'center' }}>
            Example with made-up data
          </div>
        </Figure>
        <PauseButton />
      </section>
      <Section id="ready" title="Has your spreadsheet outgrown Excel?" tint>
        <div className="cols-2" style={{ alignItems: 'start' }}>
          <ListColumn title="It’s time for an app when">
            <li>People email copies around or wait their turn to edit</li>
            <li>Only one person knows how it works</li>
            <li>Someone retypes the same details into another system</li>
            <li>You can’t tell who changed a number, or when</li>
          </ListColumn>
          <ListColumn title="Stay in Excel when" blue>
            <li>You’re still working out what to track</li>
            <li>One or two people use it</li>
            <li>It’s for analysis, budgets or a one-off list</li>
            <li>A tidier spreadsheet would fix it</li>
          </ListColumn>
        </div>
      </Section>
      <Section title="What changes when it’s an app">
        <div className="cols-3">
          <IconItem icon="who" title="Everyone at once">
            The whole team works on the same list, on any device.
          </IconItem>
          <IconItem icon="clean" title="Fewer mistakes">
            Dates have to be dates, and nobody can delete a formula.
          </IconItem>
          <IconItem icon="key" title="Private where it should be">
            Pay rates and margins only show to the people you choose.
          </IconItem>
          <IconItem icon="clock" title="A history">
            See who changed what, and put it back if it was wrong.
          </IconItem>
          <IconItem icon="loop" title="Reminders and reports">
            The Friday report makes itself, and overdue jobs speak up.
          </IconItem>
          <IconItem icon="plug" title="Connected">
            Send details on to accounting, email or your CRM without retyping them.
          </IconItem>
        </div>
      </Section>
      <Section title="How we turn a spreadsheet into an app" tint>
        <div className="cols-4">
          <Item title="Read the spreadsheet" number={1}>
            We go through the tabs and formulas with whoever made it, because the rules live there.
          </Item>
          <Item title="Agree what stays" number={2}>
            Some columns are vital and some haven’t been used in years.
          </Item>
          <Item title="Make it and test it" number={3}>
            You use it with your own data, and we check its totals against the spreadsheet.
          </Item>
          <Item title="Move across" number={4}>
            We bring your records over, and the old file becomes a backup.
          </Item>
        </div>
      </Section>
      <Questions title="Questions about replacing a spreadsheet" plain>
        <Question q="Can you replace a Microsoft Access database?" open>
          Yes. Access already keeps its data in tables, so bringing it across is often more
          straightforward than a spreadsheet. The forms and reports are made again so they work in a
          web browser.
        </Question>
        <Question q="Could we use a no-code tool instead?">
          Often, and it’s worth trying first if the job is simple. People usually come to us when
          the rules get complicated, or when the tool charges for every person who needs to look at
          it.
        </Question>
        <Question q="Can we still export to Excel?">
          Yes. Most people keep doing their own analysis in Excel, so we add an export.
        </Question>
        <Question q="What happens to our old data?">
          We clean it up with you and bring it across. Duplicates and odd dates are normal, and they
          get sorted out before you switch.
        </Question>
      </Questions>
      <Talk
        title="Which spreadsheet scares you?"
        text="Tell us what it does and who uses it. You don’t need to send the file."
      >
        <Button href="/contact">Tell us about it</Button>
        <Button href="/guides/custom-software-cost" outline>
          What affects the cost
        </Button>
      </Talk>
    </SitePage>
  )
}
