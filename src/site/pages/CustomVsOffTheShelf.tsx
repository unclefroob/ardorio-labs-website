import {
  Actions,
  Button,
  Figure,
  Hero,
  IconItem,
  ListColumn,
  PauseButton,
  Question,
  Questions,
  Talk,
  SitePage,
} from '../components'
import FitShape from '../graphics/FitShape'

export default function CustomVsOffTheShelf() {
  return (
    <SitePage page="CustomVsOffTheShelf">
      <Hero
        title="Custom software vs off the shelf"
        kicker="A guide to choosing business software"
        intro="Buy it when your problem is common. Build it when the way you work is why customers choose you."
        note="We make custom software, so we’ve tried to be fair about when you shouldn’t."
      >
        <Actions>
          <Button href="#compare">See the comparison</Button>
          <Button href="#talk" outline>
            Ask us about yours
          </Button>
        </Actions>
      </Hero>
      <section className="wrap" style={{ paddingBottom: 110 }}>
        <Figure>
          <div className="cols-2" style={{ gap: 28 }}>
            <div>
              <FitShape kind="boxed" />
              <h2 className="display size-m" style={{ marginTop: 20 }}>
                Off the shelf
              </h2>
              <p className="copy" style={{ marginTop: 6 }}>
                Quick to start. You work around the gaps.
              </p>
            </div>
            <div>
              <FitShape kind="fitted" />
              <h2 className="display size-m" style={{ marginTop: 20 }}>
                Custom
              </h2>
              <p className="copy" style={{ marginTop: 6 }}>
                Takes longer. Made to the shape of the job.
              </p>
            </div>
          </div>
        </Figure>
        <PauseButton />
      </section>
      <div id="compare" />
      <section className="tint">
        <div className="wrap band">
          <h2 className="display size-l" style={{ maxWidth: '22ch', marginBottom: 22 }}>
            The difference in one table
          </h2>
          <div style={{ marginTop: 52 }}>
            <div>
              <table
                className="compare"
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  fontSize: 17,
                  lineHeight: 1.55,
                }}
              >
                <thead>
                  <tr>
                    <th
                      scope="col"
                      style={{
                        textAlign: 'left',
                        fontWeight: 500,
                        color: '#BDB3CC',
                        padding: '0 24px 16px 0',
                      }}
                    />
                    <th
                      scope="col"
                      style={{
                        textAlign: 'left',
                        fontWeight: 500,
                        color: '#BDB3CC',
                        padding: '0 24px 16px 0',
                      }}
                    >
                      Off the shelf (SaaS)
                    </th>
                    <th
                      scope="col"
                      style={{
                        textAlign: 'left',
                        fontWeight: 500,
                        color: '#BDB3CC',
                        padding: '0 24px 16px 0',
                      }}
                    >
                      Custom (bespoke)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    style={{ borderTop: '1px solid rgba(201,169,255,.18)', verticalAlign: 'top' }}
                  >
                    <th
                      scope="row"
                      style={{
                        textAlign: 'left',
                        fontWeight: 600,
                        padding: '20px 24px 20px 0',
                        width: '23%',
                      }}
                    >
                      Time to start
                    </th>
                    <td
                      data-l="Off the shelf (SaaS)"
                      style={{ padding: '20px 24px 20px 0', color: '#D6CDE2' }}
                    >
                      Days
                    </td>
                    <td
                      data-l="Custom (bespoke)"
                      style={{ padding: '20px 24px 20px 0', color: '#D6CDE2' }}
                    >
                      Longer, because it has to be made
                    </td>
                  </tr>
                  <tr
                    style={{ borderTop: '1px solid rgba(201,169,255,.18)', verticalAlign: 'top' }}
                  >
                    <th
                      scope="row"
                      style={{
                        textAlign: 'left',
                        fontWeight: 600,
                        padding: '20px 24px 20px 0',
                        width: '23%',
                      }}
                    >
                      Paying for it
                    </th>
                    <td
                      data-l="Off the shelf (SaaS)"
                      style={{ padding: '20px 24px 20px 0', color: '#D6CDE2' }}
                    >
                      Usually per person, for as long as you use it
                    </td>
                    <td
                      data-l="Custom (bespoke)"
                      style={{ padding: '20px 24px 20px 0', color: '#D6CDE2' }}
                    >
                      Up front, or less up front plus a monthly fee
                    </td>
                  </tr>
                  <tr
                    style={{ borderTop: '1px solid rgba(201,169,255,.18)', verticalAlign: 'top' }}
                  >
                    <th
                      scope="row"
                      style={{
                        textAlign: 'left',
                        fontWeight: 600,
                        padding: '20px 24px 20px 0',
                        width: '23%',
                      }}
                    >
                      Changes
                    </th>
                    <td
                      data-l="Off the shelf (SaaS)"
                      style={{ padding: '20px 24px 20px 0', color: '#D6CDE2' }}
                    >
                      The vendor decides
                    </td>
                    <td
                      data-l="Custom (bespoke)"
                      style={{ padding: '20px 24px 20px 0', color: '#D6CDE2' }}
                    >
                      You decide
                    </td>
                  </tr>
                  <tr
                    style={{ borderTop: '1px solid rgba(201,169,255,.18)', verticalAlign: 'top' }}
                  >
                    <th
                      scope="row"
                      style={{
                        textAlign: 'left',
                        fontWeight: 600,
                        padding: '20px 24px 20px 0',
                        width: '23%',
                      }}
                    >
                      Ownership
                    </th>
                    <td
                      data-l="Off the shelf (SaaS)"
                      style={{ padding: '20px 24px 20px 0', color: '#D6CDE2' }}
                    >
                      You’re renting
                    </td>
                    <td
                      data-l="Custom (bespoke)"
                      style={{ padding: '20px 24px 20px 0', color: '#D6CDE2' }}
                    >
                      You can own it, including the code
                    </td>
                  </tr>
                  <tr
                    style={{ borderTop: '1px solid rgba(201,169,255,.18)', verticalAlign: 'top' }}
                  >
                    <th
                      scope="row"
                      style={{
                        textAlign: 'left',
                        fontWeight: 600,
                        padding: '20px 24px 20px 0',
                        width: '23%',
                      }}
                    >
                      Upkeep
                    </th>
                    <td
                      data-l="Off the shelf (SaaS)"
                      style={{ padding: '20px 24px 20px 0', color: '#D6CDE2' }}
                    >
                      Included
                    </td>
                    <td
                      data-l="Custom (bespoke)"
                      style={{ padding: '20px 24px 20px 0', color: '#D6CDE2' }}
                    >
                      Needs someone looking after it
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap band">
          <h2 className="display size-l" style={{ marginBottom: 48 }}>
            Which one do you need?
          </h2>
          <div className="cols-2" style={{ alignItems: 'start' }}>
            <ListColumn title="Build it when">
              <li>You’ve changed how you work to suit the software</li>
              <li>People copy details between systems</li>
              <li>You’ve looked, and nothing does the job</li>
            </ListColumn>
            <ListColumn title="Buy it when" blue>
              <li>The job is the same everywhere, like payroll</li>
              <li>You need it straight away</li>
              <li>One more add-on would fix it</li>
            </ListColumn>
          </div>
        </div>
      </section>
      <section className="tint">
        <div className="wrap band split-5-7">
          <div className="stack">
            <h2 className="display size-l">You can do a bit of both</h2>
            <p className="copy">
              Keep the software that works and make the piece that’s missing. It costs less than
              replacing everything, and there’s less to learn.
            </p>
          </div>
          <Figure>
            <div className="caption" style={{ marginBottom: 18 }}>
              Keep what works, add what’s missing
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
                gap: 12,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  height: 96,
                  borderRadius: 12,
                  background: '#2A2140',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  fontWeight: 500,
                  padding: 8,
                }}
              >
                Accounting
              </div>
              <div
                style={{
                  height: 96,
                  borderRadius: 12,
                  background: '#2A2140',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  fontWeight: 500,
                  padding: 8,
                }}
              >
                Email
              </div>
              <div
                style={{
                  height: 96,
                  borderRadius: 12,
                  background: '#2A2140',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  fontWeight: 500,
                  padding: 8,
                }}
              >
                Payroll
              </div>
              <div
                style={{ border: '2px dashed rgba(201,169,255,.45)', borderRadius: 14, height: 96 }}
              >
                <div
                  className="drop-in"
                  style={{
                    height: 92,
                    borderRadius: 12,
                    background: '#7A2BF5',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    fontWeight: 600,
                    padding: 8,
                  }}
                >
                  Your customer portal
                </div>
              </div>
            </div>
          </Figure>
        </div>
      </section>
      <section>
        <div className="wrap band">
          <h2 className="display size-l" style={{ maxWidth: '22ch', marginBottom: 22 }}>
            Custom software examples
          </h2>
          <div style={{ marginTop: 52 }}>
            <div className="cols-3">
              <IconItem icon="loop" title="PathIQ’s CRM">
                Selling to schools meant trials and degree lists, so the CRM is part of the product.
              </IconItem>
              <IconItem icon="grid" title="Ritchies’ staff platform">
                We’re bringing the apps that run Ritchies IGA’s stores onto one platform.
              </IconItem>
              <IconItem icon="plug" title="Rosterio and Xero">
                Xero already does payroll, so Rosterio sends it the approved hours.
              </IconItem>
            </div>
          </div>
        </div>
      </section>
      <section className="tint">
        <div className="wrap band split-5-7" style={{ alignItems: 'start' }}>
          <h2 className="display size-l">Five questions to ask first</h2>
          <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            <li
              style={{
                display: 'grid',
                gridTemplateColumns: '56px minmax(0,1fr)',
                alignItems: 'baseline',
                padding: '22px 0',
                borderTop: '1px solid rgba(201,169,255,.18)',
              }}
            >
              <span className="display" style={{ fontSize: 34, color: '#A876FF' }}>
                1
              </span>
              <span className="display size-m">How many hours a week go on the workaround?</span>
            </li>
            <li
              style={{
                display: 'grid',
                gridTemplateColumns: '56px minmax(0,1fr)',
                alignItems: 'baseline',
                padding: '22px 0',
                borderTop: '1px solid rgba(201,169,255,.18)',
              }}
            >
              <span className="display" style={{ fontSize: 34, color: '#A876FF' }}>
                2
              </span>
              <span className="display size-m">Have you tried the settings and add-ons?</span>
            </li>
            <li
              style={{
                display: 'grid',
                gridTemplateColumns: '56px minmax(0,1fr)',
                alignItems: 'baseline',
                padding: '22px 0',
                borderTop: '1px solid rgba(201,169,255,.18)',
              }}
            >
              <span className="display" style={{ fontSize: 34, color: '#A876FF' }}>
                3
              </span>
              <span className="display size-m">
                What will you pay over five years, at the size you’ll be?
              </span>
            </li>
            <li
              style={{
                display: 'grid',
                gridTemplateColumns: '56px minmax(0,1fr)',
                alignItems: 'baseline',
                padding: '22px 0',
                borderTop: '1px solid rgba(201,169,255,.18)',
              }}
            >
              <span className="display" style={{ fontSize: 34, color: '#A876FF' }}>
                4
              </span>
              <span className="display size-m">Would a customer notice the difference?</span>
            </li>
            <li
              style={{
                display: 'grid',
                gridTemplateColumns: '56px minmax(0,1fr)',
                alignItems: 'baseline',
                padding: '22px 0',
                borderTop: '1px solid rgba(201,169,255,.18)',
              }}
            >
              <span className="display" style={{ fontSize: 34, color: '#A876FF' }}>
                5
              </span>
              <span className="display size-m">Who’ll look after it?</span>
            </li>
          </ol>
        </div>
      </section>
      <Questions title="Questions about custom software" plain>
        <Question q="Is bespoke software the same as custom?" open>
          Yes. “Bespoke” is just more common in the UK.
        </Question>
        <Question q="Is custom software more expensive than SaaS?">
          Usually at the start. Compare both over several years, because per-person fees add up as
          you grow.
        </Question>
        <Question q="Is custom software only for big companies?">
          No. A small tool that fixes one awkward job can be plenty.
        </Question>
        <Question q="What happens if the developer disappears?">
          Ask who owns the code and where it’s kept. If you own a build from us, the code is yours
          to take elsewhere.
        </Question>
        <Question q="Can AI just write it for us?">
          AI makes development faster, and we use it. Someone still has to decide what to make, keep
          it secure and fix it.
        </Question>
      </Questions>
      <Talk
        title="Not sure which way to go?"
        text="Tell us what you use now and what it can’t do. If you should just buy something, we’ll tell you."
      >
        <Button href="/contact">Ask us</Button>
        <Button href="/ai-native-crm" outline>
          Custom CRMs
        </Button>
      </Talk>
    </SitePage>
  )
}
