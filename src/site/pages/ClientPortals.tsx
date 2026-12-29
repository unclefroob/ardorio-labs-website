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

export default function ClientPortals() {
  return (
    <SitePage page="ClientPortals">
      <Hero
        title="Let clients check for themselves"
        kicker="Client portal development"
        intro="Progress, files, approvals and invoices in one place, so “just checking in” emails stop landing on you."
        note="Our own clients follow their projects in a portal we made."
      >
        <Actions>
          <Button href="#talk">Talk about a portal</Button>
          <Button href="#choose" outline>
            Do you need one?
          </Button>
        </Actions>
      </Hero>
      <section className="wrap" style={{ paddingBottom: 110 }}>
        <Figure>
          <div
            style={{ display: 'flex', justifyContent: 'space-between', gap: 16, marginBottom: 22 }}
          >
            <h2 className="display size-m">Harbour Fitout</h2>
            <span className="caption">Example with made-up data</span>
          </div>
          <div className="cols-3" style={{ gap: 14 }}>
            <div className="chip lights-2" style={{ padding: 20 }}>
              Stage 3 of 5
              <div className="progress" style={{ margin: '14px 0 0' }}>
                <i />
              </div>
              <div className="caption" style={{ marginTop: 12 }}>
                Joinery goes in on Monday
              </div>
            </div>
            <div className="chip lights-12" style={{ padding: 20, background: '#5A1FC0' }}>
              Waiting on you
              <div style={{ fontWeight: 400, marginTop: 10 }}>Approve the paint colours</div>
            </div>
            <div className="chip lights-22" style={{ padding: 20 }}>
              Invoice 0042
              <div style={{ fontWeight: 400, marginTop: 10, color: '#5FE0B0' }}>Paid 12 March</div>
            </div>
          </div>
        </Figure>
        <PauseButton />
      </section>
      <Section title="What clients can do in a portal" tint>
        <div className="cols-3">
          <IconItem icon="look" title="See where things are up to">
            The stage, the next date and what’s holding it up.
          </IconItem>
          <IconItem icon="pen" title="Approve work">
            A clear yes with a date on it, which beats searching old emails.
          </IconItem>
          <IconItem icon="doc" title="Share files">
            Plans, contracts and photos stay with the job they belong to.
          </IconItem>
          <IconItem icon="ask" title="Ask and book">
            Requests arrive with the details you need to act on them.
          </IconItem>
          <IconItem icon="grid" title="Find invoices">
            Clients can download old ones without asking accounts.
          </IconItem>
          <IconItem icon="key" title="Only see their own">
            Each client signs in to their own jobs, and you choose what shows.
          </IconItem>
        </div>
      </Section>
      <Section id="choose" title="Buy client portal software or have one made?">
        <div className="cols-2" style={{ alignItems: 'start' }}>
          <ListColumn title="Have one made when">
            <li>The information lives in several of your systems</li>
            <li>Clients approve or order things in a way that’s particular to you</li>
            <li>The portal is part of why people choose you</li>
          </ListColumn>
          <ListColumn title="Buy one when" blue>
            <li>You mostly need to share files and messages</li>
            <li>Your CRM or accounting software already includes a portal</li>
            <li>You have a handful of clients</li>
          </ListColumn>
        </div>
      </Section>
      <Section title="How we make a client portal" tint>
        <div className="cols-4">
          <Item title="Read the emails" number={1}>
            What clients ask about most is what the first version should answer.
          </Item>
          <Item title="Connect your systems" number={2}>
            The portal shows what your team already records, so there’s nothing extra to update.
          </Item>
          <Item title="Try it with a few clients" number={3}>
            Friendly ones who’ll tell you what they couldn’t find.
          </Item>
          <Item title="Open it up" number={4}>
            Everyone gets an invitation, and you add more as they ask for it.
          </Item>
        </div>
      </Section>
      <Questions title="Questions about client portals" plain>
        <Question q="What is a client portal?" open>
          A private part of your website where each client signs in to see their own work, files and
          invoices. People also call it a customer portal.
        </Question>
        <Question q="Can it connect to Xero or our CRM?">
          Usually. Most accounting and CRM systems let other software read from them, and we check
          yours before agreeing what to make.
        </Question>
        <Question q="Will it have our branding?">
          Yes. It uses your name, colours and web address, so clients never see ours.
        </Question>
        <Question q="Will clients use it?">
          They will if it’s the fastest way to get an answer. Short emails that link straight to the
          thing that’s changed help a lot, and so does an easy sign-in.
        </Question>
      </Questions>
      <Talk
        title="What do clients ring you about?"
        text="Tell us the question you answer most and where the answer lives now."
      >
        <Button href="/contact">Talk about a portal</Button>
        <Button href="/contact?type=call" outline>
          Book a call
        </Button>
      </Talk>
    </SitePage>
  )
}
