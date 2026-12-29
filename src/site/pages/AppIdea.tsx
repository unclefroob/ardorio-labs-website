import {
  Actions,
  Button,
  Figure,
  Hero,
  Icon,
  Item,
  MoreLink,
  PauseButton,
  Question,
  Questions,
  Talk,
  SitePage,
} from '../components'
import CallPanel from '../graphics/CallPanel'

export default function AppIdea() {
  return (
    <SitePage page="AppIdea">
      <Hero
        title="I have an app idea. Where do I start?"
        kicker="MVP app development in Australia"
        intro="Find out if people want it, then make the smallest version that proves it."
      >
        <Actions>
          <Button href="#talk">Tell us your idea</Button>
          <Button href="#steps" outline>
            See the six steps
          </Button>
        </Actions>
      </Hero>
      <section className="wrap" style={{ paddingBottom: 110 }}>
        <div className="figure" style={{ maxWidth: 420 }}>
          <div className="glow" aria-hidden="true" />
          <div className="phone">
            <div
              style={{
                position: 'absolute',
                inset: 0,
                padding: '34px 22px',
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
              }}
              aria-hidden="true"
            >
              <span
                style={{
                  display: 'block',
                  width: '55%',
                  height: 20,
                  borderRadius: 6,
                  background: 'rgba(201,169,255,.35)',
                }}
              />
              <span
                style={{
                  display: 'block',
                  width: '80%',
                  height: 12,
                  borderRadius: 6,
                  background: 'rgba(201,169,255,.35)',
                }}
              />
              <span
                style={{
                  display: 'block',
                  height: 64,
                  borderRadius: 14,
                  border: '2px dashed rgba(201,169,255,.45)',
                }}
              />
              <span
                style={{
                  display: 'block',
                  height: 64,
                  borderRadius: 14,
                  border: '2px dashed rgba(201,169,255,.45)',
                }}
              />
              <span
                style={{
                  display: 'block',
                  height: 64,
                  borderRadius: 14,
                  border: '2px dashed rgba(201,169,255,.45)',
                }}
              />
              <span
                style={{
                  display: 'block',
                  height: 52,
                  borderRadius: 26,
                  border: '2px dashed #C9A9FF',
                  marginTop: 'auto',
                }}
              />
            </div>
            <div className="app-real">
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  padding: '34px 22px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 16,
                }}
              >
                <div className="display" style={{ fontSize: 25, lineHeight: 20 }}>
                  Book a groom
                </div>
                <div style={{ fontSize: 15, lineHeight: 12, color: '#5B4A78' }}>
                  Biscuit, Tuesday 4 March
                </div>
                <div
                  style={{
                    height: 64,
                    borderRadius: 14,
                    padding: '0 16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    background: '#fff',
                    border: '2px solid #E6DDF5',
                  }}
                >
                  <strong style={{ fontWeight: 600 }}>10:00</strong>
                  <span style={{ fontSize: 15, color: '#5B4A78' }}>Free</span>
                </div>
                <div
                  style={{
                    height: 64,
                    borderRadius: 14,
                    padding: '0 16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    background: '#E4D4FF',
                    border: '2px solid #7A2BF5',
                  }}
                >
                  <strong style={{ fontWeight: 600 }}>11:30</strong>
                  <span style={{ fontSize: 15, color: '#5B4A78' }}>Picked</span>
                </div>
                <div
                  style={{
                    height: 64,
                    borderRadius: 14,
                    padding: '0 16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    background: '#fff',
                    border: '2px solid #E6DDF5',
                  }}
                >
                  <strong style={{ fontWeight: 600 }}>2:00</strong>
                  <span style={{ fontSize: 15, color: '#5B4A78' }}>Free</span>
                </div>
                <div
                  style={{
                    height: 52,
                    borderRadius: 26,
                    background: '#7A2BF5',
                    color: '#fff',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginTop: 'auto',
                  }}
                >
                  Book 11:30
                </div>
              </div>
            </div>
            <div className="app-edge" aria-hidden="true" />
          </div>
          <p className="caption" style={{ textAlign: 'center', margin: '18px 0 0' }}>
            A made-up booking app for dog groomers
          </p>
        </div>
        <PauseButton />
      </section>
      <div id="steps" />
      <section className="tint">
        <div className="wrap band">
          <h2 className="display size-l" style={{ marginBottom: 60 }}>
            Six steps from idea to app
          </h2>
          <div className="cols-3" style={{ rowGap: 60 }}>
            <div className="stack" style={{ gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <span className="bob" style={{ display: 'block', animationDelay: '-0.6s' }}>
                  <Icon name="who" />
                </span>
                <span className="display" style={{ fontSize: 34, color: '#A876FF' }}>
                  1
                </span>
              </div>
              <h3 className="display size-m">Write down who it’s for</h3>
              <p className="copy" style={{ fontSize: 17 }}>
                If you can’t name five people, start there.
              </p>
            </div>
            <div className="stack" style={{ gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <span className="bob" style={{ display: 'block', animationDelay: '-1.2s' }}>
                  <Icon name="talk" />
                </span>
                <span className="display" style={{ fontSize: 34, color: '#A876FF' }}>
                  2
                </span>
              </div>
              <h3 className="display size-m">Talk to them</h3>
              <p className="copy" style={{ fontSize: 17 }}>
                Ask how they handle it now, before you mention your idea.
              </p>
            </div>
            <div className="stack" style={{ gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <span className="bob" style={{ display: 'block', animationDelay: '-1.8s' }}>
                  <Icon name="look" />
                </span>
                <span className="display" style={{ fontSize: 34, color: '#A876FF' }}>
                  3
                </span>
              </div>
              <h3 className="display size-m">See what’s out there</h3>
              <p className="copy" style={{ fontSize: 17 }}>
                Try the competitors and read their bad reviews.
              </p>
            </div>
            <div className="stack" style={{ gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <span className="bob" style={{ display: 'block', animationDelay: '-2.4s' }}>
                  <Icon name="cut" />
                </span>
                <span className="display" style={{ fontSize: 34, color: '#A876FF' }}>
                  4
                </span>
              </div>
              <h3 className="display size-m">Cut it down</h3>
              <p className="copy" style={{ fontSize: 17 }}>
                Pick the smallest version someone can really use.
              </p>
            </div>
            <div className="stack" style={{ gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <span className="bob" style={{ display: 'block', animationDelay: '-3.0s' }}>
                  <Icon name="make" />
                </span>
                <span className="display" style={{ fontSize: 34, color: '#A876FF' }}>
                  5
                </span>
              </div>
              <h3 className="display size-m">Make it</h3>
              <p className="copy" style={{ fontSize: 17 }}>
                A clickable design or AI-made demo first, proper development once customers sign up.
              </p>
            </div>
            <div className="stack" style={{ gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <span className="bob" style={{ display: 'block', animationDelay: '-3.6s' }}>
                  <Icon name="test" />
                </span>
                <span className="display" style={{ fontSize: 34, color: '#A876FF' }}>
                  6
                </span>
              </div>
              <h3 className="display size-m">Watch people use it</h3>
              <p className="copy" style={{ fontSize: 17 }}>
                Then fix it, grow it or stop.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap band">
          <h2 className="display size-l" style={{ maxWidth: '22ch', marginBottom: 22 }}>
            What goes in an MVP?
          </h2>
          <p className="copy">
            A minimum viable product is the smallest version people can use. For the dog groomers,
            that might be this.
          </p>
          <div style={{ marginTop: 52 }}>
            <Figure bare>
              <div className="cols-2" style={{ gap: 20, alignItems: 'stretch' }}>
                <div
                  style={{
                    border: '2px solid #A876FF',
                    borderRadius: 20,
                    padding: 24,
                    background: '#2A1555',
                  }}
                >
                  <h3 className="display size-m" style={{ marginBottom: 18 }}>
                    First version
                  </h3>
                  <div style={{ display: 'grid', gap: 12 }}>
                    <div className="chip lights-2" style={{ background: '#5A1FC0' }}>
                      See free times and book
                    </div>
                    <div className="chip lights-7" style={{ background: '#5A1FC0' }}>
                      Address and dog’s details
                    </div>
                    <div className="chip lights-12" style={{ background: '#5A1FC0' }}>
                      Reminder the day before
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    border: '2px dashed rgba(201,169,255,.4)',
                    borderRadius: 20,
                    padding: 24,
                  }}
                >
                  <h3 className="display size-m" style={{ marginBottom: 18, color: '#BDB3CC' }}>
                    Can wait
                  </h3>
                  <div style={{ display: 'grid', gap: 12 }}>
                    <div
                      className="chip lights-22"
                      style={{ background: 'none', color: '#BDB3CC' }}
                    >
                      Loyalty points
                    </div>
                    <div
                      className="chip lights-27"
                      style={{ background: 'none', color: '#BDB3CC' }}
                    >
                      Reviews and photos
                    </div>
                    <div
                      className="chip lights-32"
                      style={{ background: 'none', color: '#BDB3CC' }}
                    >
                      Separate iPhone and Android apps
                    </div>
                  </div>
                </div>
              </div>
            </Figure>
          </div>
        </div>
      </section>
      <section className="tint">
        <div className="wrap band split-5-7">
          <div className="stack">
            <h2 className="display size-l">How PathIQ got from idea to launch</h2>
            <p className="copy">
              Calum Batey wanted to help students choose a career. Instead of another quiz, we made
              a way to try the job. It went live in June 2026.
            </p>
            <MoreLink href="/pathiq">See PathIQ</MoreLink>
          </div>
          <div style={{ position: 'relative' }}>
            <div className="glow" aria-hidden="true" />
            <CallPanel />
          </div>
        </div>
      </section>
      <section className="wrap band">
        <h2 className="display size-l" style={{ marginBottom: 56 }}>
          What we do on an MVP
        </h2>
        <div className="cols-4">
          <Item title="Shape it" number={1}>
            Test the riskiest part first.
          </Item>
          <Item title="Make it" number={2}>
            Design, development and AI features.
          </Item>
          <Item title="Test it" number={3}>
            Real users try it, and we adjust.
          </Item>
          <Item title="Launch it" number={4}>
            Then get ready to sell or raise money.
          </Item>
        </div>
      </section>
      <Questions title="Questions about app ideas">
        <Question q="How do I protect my app idea?" open>
          Copyright generally covers code and designs, and not the idea itself. Ask for a
          confidentiality agreement before sharing details, and see an intellectual property lawyer
          about trade marks and patents.
        </Question>
        <Question q="How much does it cost to build an MVP?">
          It depends on what’s in the first version and what it connects to. We agree that with you,
          then give you a price in writing.
        </Question>
        <Question q="What if I have an idea but no money?">
          Steps one to four mostly cost time. People asking to use it, and a clickable design, will
          help you find a co-founder, grant or investor.
        </Question>
        <Question q="Do I need an app or a website?">
          A website that works well on phones is often enough to start. You’re more likely to need
          an app for the camera, location or working offline.
        </Question>
        <Question q="Who owns the app?">
          If you pay for the build, you do, including the code.
        </Question>
      </Questions>
      <Talk title="Tell us your idea" text="Tell us who it’s for and what they do now.">
        <Button href="/contact">Tell us your idea</Button>
        <Button href="/guides/custom-software-vs-off-the-shelf" outline>
          Custom or off the shelf?
        </Button>
      </Talk>
    </SitePage>
  )
}
