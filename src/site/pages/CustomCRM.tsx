import {
  Actions,
  Button,
  Figure,
  Hero,
  IconItem,
  Item,
  ListColumn,
  MoreLink,
  PauseButton,
  Question,
  Questions,
  Talk,
  SitePage,
} from '../components'
import CrmBoard from '../graphics/CrmBoard'

export default function CustomCRM() {
  return (
    <SitePage page="CustomCRM">
      <Hero
        title="A custom CRM that fits how you work"
        kicker="Custom CRM development in Australia"
        intro="Your stages, your words, and AI to do the typing. You can own the whole thing."
      >
        <Actions>
          <Button href="#talk">Talk to us about a CRM</Button>
          <Button href="#fit" outline>
            See if you need one
          </Button>
        </Actions>
      </Hero>
      <section className="wrap" style={{ paddingBottom: 110 }}>
        <Figure>
          <CrmBoard />
        </Figure>
        <PauseButton />
      </section>
      <section className="tint">
        <div className="wrap band">
          <h2 className="display size-l" style={{ maxWidth: '22ch', marginBottom: 22 }}>
            It keeps itself up to date
          </h2>
          <p className="copy">
            Most CRMs go stale because someone has to feed them. An AI CRM can pull the details in
            for you, and AI is optional.
          </p>
          <div style={{ marginTop: 52 }}>
            <Figure>
              <div className="flow">
                <div style={{ display: 'grid', gap: 14 }}>
                  <div className="chip">An email from Karen</div>
                  <div className="chip">Thursday’s phone call</div>
                  <div className="chip">The quote form</div>
                  <div className="chip">Last year’s spreadsheet</div>
                </div>
                <svg
                  className="desktop-only"
                  viewBox="0 0 160 260"
                  width="160"
                  height="260"
                  fill="none"
                  stroke="#A876FF"
                  strokeWidth="2.5"
                  aria-hidden="true"
                >
                  <path className="wire" d="M4 32 C90 32 70 130 156 130" />
                  <path className="wire" d="M4 97 C90 97 70 130 156 130" />
                  <path className="wire" d="M4 163 C90 163 70 130 156 130" />
                  <path className="wire" d="M4 228 C90 228 70 130 156 130" />
                </svg>
                <div
                  style={{
                    background: '#0B0713',
                    border: '1px solid rgba(201,169,255,.3)',
                    borderRadius: 16,
                    padding: 24,
                    marginTop: 0,
                  }}
                >
                  <div style={{ fontWeight: 600, fontSize: 20 }}>Bayside Homes</div>
                  <div className="caption" style={{ marginBottom: 12 }}>
                    Karen Doyle, made-up example
                  </div>
                  <div
                    className="lights-7"
                    style={{
                      padding: '11px 0',
                      borderTop: '1px solid rgba(201,169,255,.18)',
                      fontSize: 16,
                    }}
                  >
                    Wants a new kitchen and laundry
                  </div>
                  <div
                    className="lights-17"
                    style={{
                      padding: '11px 0',
                      borderTop: '1px solid rgba(201,169,255,.18)',
                      fontSize: 16,
                    }}
                  >
                    Quote sent on Tuesday
                  </div>
                  <div
                    className="lights-27"
                    style={{
                      padding: '11px 0',
                      borderTop: '1px solid rgba(201,169,255,.18)',
                      fontSize: 16,
                    }}
                  >
                    Prefers a call after 3pm
                  </div>
                  <div
                    className="lights-37"
                    style={{
                      padding: '11px 0',
                      borderTop: '1px solid rgba(201,169,255,.18)',
                      fontSize: 16,
                    }}
                  >
                    <span style={{ color: '#C9A9FF', fontWeight: 600 }}>Ring her on Monday</span>
                  </div>
                </div>
              </div>
            </Figure>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap band">
          <h2 className="display size-l" style={{ maxWidth: '22ch', marginBottom: 22 }}>
            What an AI CRM can take off your team
          </h2>
          <div style={{ marginTop: 52 }}>
            <div className="cols-3" style={{ rowGap: 52 }}>
              <IconItem icon="clean" title="Clean records">
                Calls and emails logged, duplicates merged.
              </IconItem>
              <IconItem icon="ring" title="Who to ring next">
                Brings up quotes that have gone quiet.
              </IconItem>
              <IconItem icon="pen" title="First drafts">
                Follow-ups and proposals, ready to check.
              </IconItem>
              <IconItem icon="loop" title="Routine steps">
                Automations you can set up without code.
              </IconItem>
              <IconItem icon="ask" title="Quick answers">
                Ask which quotes are open in Geelong.
              </IconItem>
              <IconItem icon="plug" title="Your other tools">
                Connects to email, calendar, accounts and phones.
              </IconItem>
            </div>
          </div>
        </div>
      </section>
      <div id="fit" />
      <section className="tint">
        <div className="wrap band">
          <h2 className="display size-l" style={{ marginBottom: 48 }}>
            Custom CRM or off the shelf?
          </h2>
          <div className="cols-2" style={{ alignItems: 'start' }}>
            <ListColumn title="Go custom when">
              <li>Nobody else sells the way you do</li>
              <li>Half the team keeps a private spreadsheet</li>
              <li>Each new hire means another licence</li>
            </ListColumn>
            <ListColumn title="Buy one when" blue>
              <li>You’ve never used a CRM</li>
              <li>Your pipeline is a simple list</li>
              <li>You need it working by next week</li>
            </ListColumn>
          </div>
          <div style={{ marginTop: 36 }}>
            <MoreLink href="/guides/custom-software-vs-off-the-shelf">
              See the full comparison
            </MoreLink>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap band split-5-7">
          <div className="stack">
            <h2 className="display size-l">The CRM we made for PathIQ</h2>
            <p className="copy">
              Selling to schools meant trials, degree lists and invoices as well as leads, so we
              made the CRM part of the product.
            </p>
            <MoreLink href="/pathiq">See PathIQ</MoreLink>
          </div>
          <Figure>
            <div className="caption" style={{ marginBottom: 22 }}>
              PathIQ’s sales stages
            </div>
            <div className="pipeline">
              <div>
                <i />
                <span style={{ display: 'block', marginTop: 12, fontSize: 16, fontWeight: 500 }}>
                  New
                </span>
              </div>
              <div>
                <i />
                <span style={{ display: 'block', marginTop: 12, fontSize: 16, fontWeight: 500 }}>
                  Contacted
                </span>
              </div>
              <div>
                <i />
                <span style={{ display: 'block', marginTop: 12, fontSize: 16, fontWeight: 500 }}>
                  Meeting
                </span>
              </div>
              <div>
                <i />
                <span style={{ display: 'block', marginTop: 12, fontSize: 16, fontWeight: 500 }}>
                  Qualified
                </span>
              </div>
              <div>
                <i />
                <span style={{ display: 'block', marginTop: 12, fontSize: 16, fontWeight: 500 }}>
                  Offer
                </span>
              </div>
              <div>
                <i />
                <span style={{ display: 'block', marginTop: 12, fontSize: 16, fontWeight: 500 }}>
                  Won
                </span>
              </div>
            </div>
          </Figure>
        </div>
      </section>
      <section className="tint">
        <div className="wrap band">
          <h2 className="display size-l" style={{ marginBottom: 56 }}>
            How we move you across
          </h2>
          <div className="cols-4">
            <Item title="Learn how you sell" number={1}>
              We sit with the people who use it now.
            </Item>
            <Item title="Agree the first version" number={2}>
              You see screens and a price first.
            </Item>
            <Item title="Bring your data over" number={3}>
              From your old CRM or your spreadsheets.
            </Item>
            <Item title="Settle in" number={4}>
              We train the team and fix what’s off.
            </Item>
          </div>
        </div>
      </section>
      <Questions title="Questions about custom CRMs" plain>
        <Question q="How much does a custom CRM cost?" open>
          It depends on how many people use it, how much history moves across and what it connects
          to. You’ll have the full price in writing before you commit.
        </Question>
        <Question q="Can you move our data from Salesforce or HubSpot?">
          Yes, and from spreadsheets, as long as you can export it or give us access.
        </Question>
        <Question q="Do we own the CRM?">
          You can own it outright, code included, or pay less up front and subscribe.
        </Question>
        <Question q="Can we build our own CRM with AI?">
          For one person or a trial, yes. Once a team relies on it, someone has to look after
          permissions, backups and fixes.
        </Question>
        <Question q="Is there something ready-made?">
          Ardorio AI answers from your documents and drafts in your voice, alongside the tools you
          use now.
        </Question>
      </Questions>
      <Talk
        title="What’s your CRM making you do?"
        text="Tell us what you use now, and we’ll say so if you’d be better off buying one."
      >
        <Button href="/contact">Talk to us about a CRM</Button>
        <Button href="/services/training" outline>
          AI training
        </Button>
      </Talk>
    </SitePage>
  )
}
