import { Link } from 'react-router-dom'
import {
  Actions,
  Button,
  Figure,
  Hero,
  Icon,
  IconItem,
  ListColumn,
  MoreLink,
  PauseButton,
  Question,
  Questions,
  Quote,
  Screenshot,
  Talk,
  Timeline,
  SitePage,
} from '../components'
import CallPanel from '../graphics/CallPanel'
import CrmBoard from '../graphics/CrmBoard'
import FitShape from '../graphics/FitShape'
import TrainingLevels from '../graphics/TrainingLevels'

export default function Home() {
  return (
    <SitePage page="Home">
      <Hero
        title="Stop working around your software."
        kicker="Custom software development in Australia"
        intro="We find the jobs your systems can’t do and make the software that does them, with AI where it helps."
      >
        <Actions>
          <Button href="#talk">Tell us what’s slowing you down</Button>
          <Button href="#crm" outline>
            See what we make
          </Button>
        </Actions>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '22px 44px',
            flexWrap: 'wrap',
            marginTop: 28,
          }}
        >
          <span style={{ color: '#BDB3CC' }}>Working with</span>
          <img
            src="/clients/ritchies-light.svg"
            alt="Ritchies IGA and Liquor"
            width="250"
            height="22"
          />
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 9,
              fontWeight: 600,
              fontSize: 23,
              letterSpacing: '-.02em',
            }}
          >
            <img
              src="/clients/pathiq-mark.png"
              width={160}
              height={166}
              alt=""
              style={{ height: 28, width: 'auto', filter: 'brightness(0) invert(1)' }}
            />
            PathIQ
          </span>
        </div>
      </Hero>
      <section className="wrap" style={{ paddingBottom: 110 }}>
        <Figure>
          <div className="flow">
            <div style={{ display: 'grid', gap: 18 }}>
              <div className="chip bob" style={{ animationDelay: '-0s', transform: 'none' }}>
                <strong style={{ fontWeight: 600 }}>Jobs FINAL v7.xlsx</strong>
                <span
                  style={{
                    display: 'block',
                    marginTop: 3,
                    fontSize: 14,
                    fontWeight: 400,
                    color: '#BDB3CC',
                  }}
                >
                  Locked for editing
                </span>
              </div>
              <div className="chip bob" style={{ animationDelay: '-1.2s', transform: 'none' }}>
                <strong style={{ fontWeight: 600 }}>Site crew group chat</strong>
                <span
                  style={{
                    display: 'block',
                    marginTop: 3,
                    fontSize: 14,
                    fontWeight: 400,
                    color: '#BDB3CC',
                  }}
                >
                  148 unread
                </span>
              </div>
              <div className="chip bob" style={{ animationDelay: '-2.3s', transform: 'none' }}>
                <strong style={{ fontWeight: 600 }}>Ask Deb</strong>
                <span
                  style={{
                    display: 'block',
                    marginTop: 3,
                    fontSize: 14,
                    fontWeight: 400,
                    color: '#BDB3CC',
                  }}
                >
                  Only Deb knows
                </span>
              </div>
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
              <path className="wire" d="M4 42 C90 42 70 130 156 130" />
              <path className="wire" d="M4 130 C90 130 70 130 156 130" />
              <path className="wire" d="M4 218 C90 218 70 130 156 130" />
            </svg>
            <div
              style={{
                background: '#0B0713',
                border: '1px solid rgba(201,169,255,.3)',
                borderRadius: 16,
                padding: 24,
              }}
            >
              <div style={{ fontWeight: 600, fontSize: 20 }}>Today’s jobs</div>
              <div className="caption" style={{ marginBottom: 12 }}>
                Example with made-up data
              </div>
              <div
                className="lights-7"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 12,
                  padding: '12px 0',
                  borderTop: '1px solid rgba(201,169,255,.18)',
                  fontSize: 16,
                }}
              >
                <span>Harbour Fitout</span>
                <span style={{ color: '#5FE0B0' }}>On site</span>
              </div>
              <div
                className="lights-17"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 12,
                  padding: '12px 0',
                  borderTop: '1px solid rgba(201,169,255,.18)',
                  fontSize: 16,
                }}
              >
                <span>Coastal Dental</span>
                <span style={{ color: '#FFC766' }}>Needs approval</span>
              </div>
              <div
                className="lights-27"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 12,
                  padding: '12px 0',
                  borderTop: '1px solid rgba(201,169,255,.18)',
                  fontSize: 16,
                }}
              >
                <span>Metro Clinics</span>
                <span style={{ color: '#C9A9FF' }}>Invoice sent</span>
              </div>
            </div>
          </div>
        </Figure>
        <PauseButton />
      </section>
      <section id="crm" className="tint">
        <div className="wrap band split-5-7">
          <div className="stack">
            <h2 className="display size-l">A custom CRM your team won’t avoid</h2>
            <p className="copy">
              Your stages and your words, with records that stay up to date, answers from what your
              business already knows and follow-ups drafted in your voice. The AI is optional, and
              there’s no licence per person.
            </p>
            <MoreLink href="/ai-native-crm">More about custom CRMs</MoreLink>
          </div>
          <div style={{ position: 'relative' }}>
            <div className="glow" aria-hidden="true" />
            <div className="panel" style={{ padding: 24 }}>
              <CrmBoard />
            </div>
          </div>
        </div>
      </section>
      <section id="intranet">
        <div className="wrap band split-7-5">
          <div style={{ position: 'relative' }}>
            <div className="glow" aria-hidden="true" />
            <div
              className="panel"
              style={{
                padding: 24,
                fontSize: 15,
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  gap: 12,
                }}
              >
                <span style={{ fontWeight: 600, fontSize: 19 }}>Morning, Sarah</span>
                <span style={{ fontSize: 14, color: '#BDB3CC' }}>Example with made-up data</span>
              </div>
              <div
                style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: 12 }}
              >
                <div style={{ background: '#221834', borderRadius: 10, padding: 14 }}>
                  <div style={{ fontWeight: 600 }}>Your next shift</div>
                  <div style={{ fontSize: 14, color: '#BDB3CC', marginTop: 3 }}>
                    Today, 10am to 6pm
                  </div>
                </div>
                <div style={{ background: '#221834', borderRadius: 10, padding: 14 }}>
                  <div style={{ fontWeight: 600 }}>Leave</div>
                  <div style={{ fontSize: 14, color: '#BDB3CC', marginTop: 3 }}>8 days left</div>
                </div>
                <div style={{ background: '#221834', borderRadius: 10, padding: 14 }}>
                  <div style={{ fontWeight: 600 }}>Forms</div>
                  <div style={{ fontSize: 14, color: '#BDB3CC', marginTop: 3 }}>
                    1 waiting on you
                  </div>
                </div>
                <div style={{ background: '#221834', borderRadius: 10, padding: 14 }}>
                  <div style={{ fontWeight: 600 }}>News</div>
                  <div style={{ fontSize: 14, color: '#BDB3CC', marginTop: 3 }}>
                    Easter trading hours
                  </div>
                </div>
              </div>
              <div
                style={{
                  background: '#0B0713',
                  borderRadius: 12,
                  padding: '18px 20px',
                  lineHeight: 1.55,
                }}
              >
                <div className="lights-7" style={{ fontWeight: 600 }}>
                  Can I refund $240 without a manager?
                </div>
                <div className="lights-17" style={{ marginTop: 8, color: '#D6CDE2' }}>
                  No. Anything over $200 needs a manager to approve it at the register.
                </div>
                <div
                  className="lights-27"
                  style={{
                    marginTop: 10,
                    color: '#C9A9FF',
                    textDecoration: 'underline',
                    textUnderlineOffset: 3,
                  }}
                >
                  Refunds policy, page 3
                </div>
              </div>
            </div>
          </div>
          <div className="stack first-on-phone">
            <h2 className="display size-l">A staff app and intranet in one place</h2>
            <p className="copy">
              Rosters, leave, forms, documents, news and the apps your team opens every day, showing
              each person what their role allows. Add an assistant that answers from your policies,
              or leave it out.
            </p>
            <p className="copy">
              We’re doing this with Ritchies now, for the apps that run their stores.
            </p>
            <MoreLink href="/services/staff-apps">More about staff apps and intranets</MoreLink>
          </div>
        </div>
      </section>
      <section id="products" className="tint">
        <div className="wrap band">
          <div className="cols-2" style={{ alignItems: 'end', marginBottom: 60 }}>
            <h2 className="display size-l">You’ve got the idea but not the team</h2>
            <div className="stack" style={{ gap: 10 }}>
              <p className="copy">
                We take products from first conversation to MVP to launch, covering strategy,
                architecture, design and engineering for web and mobile. PathIQ was a founder’s
                idea, and Rosterio is our own.
              </p>
              <MoreLink href="/services/mvp">I have an app idea, where do I start?</MoreLink>
            </div>
          </div>
          <div className="split-7-5" style={{ gap: 40, alignItems: 'start' }}>
            <div className="stack" style={{ alignItems: 'stretch' }}>
              <Screenshot
                src="/site/roster-week.webp"
                alt="The Rosterio roster for a week, with one shift flagged because it needs a meal break"
                height={430}
              />
              <Link
                to="/rosterio"
                style={{
                  position: 'relative',
                  fontSize: 18,
                  fontWeight: 500,
                  padding: '8px 0',
                  textDecoration: 'underline',
                  textUnderlineOffset: 5,
                  textDecorationColor: '#863BFF',
                }}
              >
                Rosterio, for rosters and timesheets
              </Link>
            </div>
            <div className="stack" style={{ alignItems: 'stretch' }}>
              <CallPanel />
              <Link
                to="/pathiq"
                style={{
                  fontSize: 18,
                  fontWeight: 500,
                  padding: '8px 0',
                  textDecoration: 'underline',
                  textUnderlineOffset: 5,
                  textDecorationColor: '#863BFF',
                }}
              >
                PathIQ, for students choosing a career
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section id="tools" className="wrap band">
        <div className="cols-3">
          <IconItem icon="grid" title="Smaller tools count too">
            Dashboards, approvals, quoting, client portals, admin screens and that report somebody
            rebuilds in Excel every Friday, all following your access rules.
          </IconItem>
          <IconItem icon="loop" title="AI automation for the admin">
            It reads documents, sorts enquiries and writes first drafts, and a person checks what
            matters.
          </IconItem>
          <IconItem icon="plug" title="Joining up what you have">
            Keep the systems you like. We’ll connect them so nobody types things twice.
          </IconItem>
        </div>
        <div style={{ marginTop: 40, display: 'flex', gap: '12px 36px', flexWrap: 'wrap' }}>
          <MoreLink href="/services/spreadsheet-to-app">Turn a spreadsheet into an app</MoreLink>
          <MoreLink href="/services/applied-ai">AI automation examples</MoreLink>
          <MoreLink href="/services/client-portals">Client portals</MoreLink>
        </div>
      </section>
      <section className="tint">
        <div className="wrap band">
          <h2 className="display size-l" style={{ marginBottom: 56 }}>
            Custom software or off the shelf?
          </h2>
          <div className="cols-2" style={{ gap: 80 }}>
            <div>
              <div style={{ maxWidth: 250, marginBottom: 26 }}>
                <FitShape kind="fitted" />
              </div>
              <ListColumn title="It’s probably worth it when">
                <li>You pay for seats nobody uses</li>
                <li>You’ve changed how you work to suit the software</li>
                <li>People copy details between systems</li>
                <li>You’ve looked, and nobody sells it</li>
              </ListColumn>
            </div>
            <div>
              <div style={{ maxWidth: 250, marginBottom: 26 }}>
                <FitShape kind="boxed" />
              </div>
              <ListColumn title="Stick with what you’ve got when" blue>
                <li>It does the job and nobody complains</li>
                <li>The process still changes every month</li>
                <li>Your vendor could make the change</li>
                <li>Only one person would use it</li>
              </ListColumn>
            </div>
          </div>
          <div style={{ marginTop: 36 }}>
            <MoreLink href="/guides/custom-software-vs-off-the-shelf">
              See the full comparison
            </MoreLink>
          </div>
        </div>
      </section>
      <section className="wrap band">
        <h2 className="display size-l" style={{ marginBottom: 56 }}>
          How a job runs
        </h2>
        <Timeline count={5}>
          <IconItem icon="look" title="Find the gaps">
            We sit with your team and map the work, or skip this if you know what you need.
          </IconItem>
          <IconItem icon="doc" title="Agree the plan">
            A price and results we can measure. Take it elsewhere if you like.
          </IconItem>
          <IconItem icon="make" title="Design it">
            You click through the screens before we build.
          </IconItem>
          <IconItem icon="cut" title="Build it">
            In stages, so you’re using it early.
          </IconItem>
          <IconItem icon="key" title="Hand it over">
            We launch, train your team and stay on to support it.
          </IconItem>
        </Timeline>
        <div className="cols-2" style={{ marginTop: 96, gap: 32 }}>
          <div className="panel stack" style={{ padding: 40, gap: 14 }}>
            <Icon name="key" />
            <h3 className="display" style={{ fontSize: 32 }}>
              You own it
            </h3>
            <p className="copy">A fixed price, and the software and code are yours.</p>
          </div>
          <div className="panel stack" style={{ padding: 40, gap: 14 }}>
            <Icon name="loop" />
            <h3 className="display" style={{ fontSize: 32 }}>
              You subscribe to it
            </h3>
            <p className="copy">
              Less up front, then a monthly fee. We keep ownership and look after it.
            </p>
          </div>
        </div>
      </section>
      <section id="training" className="tint">
        <div className="wrap band">
          <h2 className="display size-l" style={{ marginBottom: 18 }}>
            AI training for your staff
          </h2>
          <p className="copy" style={{ marginBottom: 48 }}>
            Hands-on workshops in ChatGPT, Copilot or Claude, using work already on your team’s
            plate, with rules for what can go in. We run them in Melbourne and online across
            Australia and New Zealand, alone or with a build.
          </p>
          <TrainingLevels />
          <div
            style={{
              marginTop: 32,
              display: 'flex',
              gap: '12px 36px',
              flexWrap: 'wrap',
              alignItems: 'center',
            }}
          >
            <MoreLink href="/services/training">See the AI training workshops</MoreLink>
          </div>
          <p className="copy" style={{ marginTop: 24 }}>
            Want AI without a custom build?{' '}
            <Link
              to="/ardorio-ai"
              style={{
                color: '#fff',
                textDecoration: 'underline',
                textUnderlineOffset: 4,
                textDecorationColor: '#863BFF',
              }}
            >
              Ardorio AI
            </Link>{' '}
            is ready-made. It answers from your documents and drafts in your voice.
          </p>
        </div>
      </section>
      <Quote>
        They’ve been an extension of our team throughout, and their support has been instrumental in
        turning PathIQ from an idea into a real, functioning product.
      </Quote>
      <Questions title="Before you get in touch">
        <Question q="Do we have to use AI?" open>
          No. We’ll tell you when ordinary software would do the job better.
        </Question>
        <Question q="Who owns the software and the code?">
          You choose. Pay for the build and own it outright, or subscribe and we keep ownership.
          Your data is yours either way.
        </Question>
        <Question q="How long does custom software take?">
          It depends on the size of the job. You’ll have dates before you commit.
        </Question>
        <Question q="How much does custom software cost?">
          It depends on how many people will use it, what it connects to and how much has to move
          across. You’ll have the full price in writing before you commit.{' '}
          <Link to="/guides/custom-software-cost" className="source">
            See what affects the cost
          </Link>
          .
        </Question>
        <Question q="Can you replace our Excel spreadsheet?">
          Yes, or an old Access database. We move the data across and give everyone a proper screen
          to use.{' '}
          <Link to="/services/spreadsheet-to-app" className="source">
            How a spreadsheet becomes an app
          </Link>
          .
        </Question>
        <Question q="I have an app idea. Where do I start?">
          With who it’s for and the smallest version worth launching, which people call an MVP.{' '}
          <Link
            to="/services/mvp"
            style={{
              color: '#E4DDEE',
              textDecoration: 'underline',
              textUnderlineOffset: 4,
              textDecorationColor: '#863BFF',
            }}
          >
            Here are the six steps
          </Link>
          .
        </Question>
        <Question q="Will it work with our current systems?">
          Usually. We check how each one connects before you commit.
        </Question>
      </Questions>
      <Talk title="What’s the job nobody wants to do?" text="A couple of lines is plenty.">
        <Button href="/contact">Tell us about it</Button>
        <Button href="/contact?type=call" outline>
          Book a call
        </Button>
        <Button href="/work" outline>
          See our work
        </Button>
      </Talk>
    </SitePage>
  )
}
