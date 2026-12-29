import {
  Actions,
  Button,
  DetailRow,
  Figure,
  Hero,
  IconItem,
  MoreLink,
  PauseButton,
  Question,
  Questions,
  Quote,
  Talk,
  Timeline,
  SitePage,
} from '../components'
import CallPanel from '../graphics/CallPanel'

export default function PathIQ() {
  return (
    <SitePage page="PathIQ">
      <Hero
        title="Try a career before you choose it"
        kicker={
          <>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
              <img
                src="/clients/pathiq-mark.png"
                width={160}
                height={166}
                alt=""
                style={{ height: 24, width: 'auto', filter: 'brightness(0) invert(1)' }}
              />
              PathIQ, for career exploration
            </span>
          </>
        }
        intro="Students spend a day in the job, take live calls from AI characters and get matched to degrees."
      >
        <Actions>
          <Button href="https://pathiq.com.au">Visit pathiq.com.au</Button>
          <Button href="#talk" outline>
            Book a demo
          </Button>
        </Actions>
      </Hero>
      <section className="wrap" style={{ paddingBottom: 110 }}>
        <div style={{ position: 'relative', maxWidth: 900, margin: '0 auto' }}>
          <div className="glow" aria-hidden="true" />
          <CallPanel big />
        </div>
        <PauseButton />
      </section>
      <section className="tint">
        <div className="wrap band split-5-7">
          <div className="stack">
            <h2 className="display size-l">There’s no script to follow</h2>
            <p className="copy">
              A client, colleague or patient reacts to what students say and how they say it. They
              can interrupt, or type instead, and how the work goes decides how the day ends.
            </p>
            <p className="copy">
              <span
                className="display"
                style={{ fontSize: 44, color: '#C9A9FF', display: 'block', lineHeight: 1.1 }}
              >
                170+ careers
              </span>
              from finance and health to law and the trades
            </p>
          </div>
          <Figure>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: 12,
                marginBottom: 10,
              }}
            >
              <span style={{ fontWeight: 600, fontSize: 18 }}>
                The cybersecurity day has three possible endings
              </span>
              <span className="caption">Illustration</span>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr) minmax(0,1.1fr)',
                alignItems: 'center',
              }}
            >
              <div
                className="chip"
                style={{ background: '#5A1FC0', textAlign: 'center', padding: '16px 8px' }}
              >
                Your first call
              </div>
              <svg
                viewBox="0 0 160 260"
                width="100%"
                height="260"
                preserveAspectRatio="none"
                fill="none"
                strokeWidth="3"
                aria-hidden="true"
              >
                <path className="branch-line" stroke="#5FE0B0" d="M0 130C80 130 80 40 160 40" />
                <path className="branch-line" stroke="#FFC766" d="M0 130H160" />
                <path className="branch-line" stroke="#FF8FA3" d="M0 130C80 130 80 220 160 220" />
              </svg>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-around',
                  height: 260,
                }}
              >
                <div
                  className="chip lights-7"
                  style={{ borderColor: '#5FE0B0', textAlign: 'center', padding: '14px 6px' }}
                >
                  One ending
                </div>
                <div
                  className="chip lights-22"
                  style={{ borderColor: '#FFC766', textAlign: 'center', padding: '14px 6px' }}
                >
                  Another
                </div>
                <div
                  className="chip lights-37"
                  style={{ borderColor: '#FF8FA3', textAlign: 'center', padding: '14px 6px' }}
                >
                  Or this one
                </div>
              </div>
            </div>
          </Figure>
        </div>
      </section>
      <section className="wrap band">
        <h2 className="display size-l" style={{ marginBottom: 56 }}>
          How a career simulation works
        </h2>
        <Timeline count={5}>
          <IconItem icon="ask" title="Take the career quiz">
            It suggests careers worth trying.
          </IconItem>
          <IconItem icon="ring" title="Spend a day in the job">
            Calls, decisions and written tasks.
          </IconItem>
          <IconItem icon="test" title="See how they went">
            Feedback in seconds, against the school or university’s own standard.
          </IconItem>
          <IconItem icon="look" title="See where it leads">
            The long-term picture, and how the job could change in 10 years.
          </IconItem>
          <IconItem icon="cap" title="Find the degree">
            With ATAR ranges where universities publish them.
          </IconItem>
        </Timeline>
      </section>
      <section className="tint">
        <div className="wrap band">
          <div className="cols-3">
            <IconItem icon="who" title="For students">
              Know what a job is like before three years of study.
            </IconItem>
            <IconItem icon="school" title="For schools">
              See what students tried and how they went, before the careers chat.
            </IconItem>
            <IconItem icon="cap" title="For universities">
              Meet students who’ve tried the work your degrees lead to.
            </IconItem>
          </div>
        </div>
      </section>
      <section id="made" className="wrap band">
        <div className="split-5-7" style={{ alignItems: 'start' }}>
          <div className="stack">
            <h2 className="display size-l">How we made it</h2>
            <p className="copy">
              Calum came to us with the idea. We shaped it together, then took it through
              architecture, design, engineering and launch.
            </p>
            <MoreLink href="/work/pathiq">Read the case study</MoreLink>
          </div>
          <div>
            <DetailRow title="The product" lead="What students use">
              The quiz, simulations, results, and matching to careers and degrees
            </DetailRow>
            <DetailRow title="The back office" lead="What Calum’s team uses">
              Schools, universities, content, billing and sales
            </DetailRow>
            <DetailRow title="The marking" lead="What keeps it fair">
              Staff set what a good answer looks like. Claude marks written answers against it, and
              fixed rules score the rest.
            </DetailRow>
          </div>
        </div>
      </section>
      <Quote tight>
        Working with Ryan and Jansen from Ardorio has been a game changer for bringing PathIQ to
        life.
      </Quote>
      <Questions title="Questions about career simulations">
        <Question q="What is a career simulation?" open>
          A day in a job that students can try on a computer, with tasks from the real role and
          people to talk to.
        </Question>
        <Question q="How is it different from a career quiz?">
          A quiz suggests careers. PathIQ starts with one, then lets students try the work.
        </Question>
        <Question q="Do students need a microphone?">No. Every call can be typed.</Question>
      </Questions>
      <Talk
        title="Got an idea of your own?"
        text="Tell us who it’s for. We also make CRMs, staff apps, internal tools and full products."
      >
        <Button href="/contact">Tell us your idea</Button>
        <Button href="/" outline>
          See custom builds
        </Button>
      </Talk>
    </SitePage>
  )
}
