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
  Talk,
  SitePage,
} from '../components'
import TrainingLevels from '../graphics/TrainingLevels'

export default function AITraining() {
  return (
    <SitePage page="AITraining">
      <Hero
        title="AI training for employees, using their own work"
        kicker="ChatGPT, Microsoft Copilot and Claude"
        intro="Hands-on workshops in Melbourne, or online across Australia and New Zealand. Everyone brings a real task and learns to do it faster."
      >
        <Actions>
          <Button href="#talk">Ask about a workshop</Button>
          <Button href="#levels" outline>
            See the levels
          </Button>
        </Actions>
      </Hero>
      <section className="wrap" style={{ paddingBottom: 110 }}>
        <Figure>
          <div
            style={{ display: 'flex', justifyContent: 'space-between', gap: 12, marginBottom: 20 }}
          >
            <span style={{ fontWeight: 600, fontSize: 18 }}>Same job, better prompt</span>
            <span className="caption">Example</span>
          </div>
          <div className="cols-2" style={{ gap: 20 }}>
            <div style={{ background: '#221834', borderRadius: 14, padding: 22 }}>
              <div className="caption">Before the workshop</div>
              <p style={{ margin: '10px 0 0', fontSize: 19, lineHeight: 1.5 }}>
                Write an email about the delay.
              </p>
            </div>
            <div
              style={{
                background: '#33186A',
                border: '1px solid #A876FF',
                borderRadius: 14,
                padding: 22,
              }}
            >
              <div style={{ fontSize: 15, color: '#E3D2FF' }}>After</div>
              <p className="type-on" style={{ margin: '10px 0 0', fontSize: 19, lineHeight: 1.5 }}>
                Write to customers whose orders are late. Say what’s delayed, give the new date and
                keep it under 80 words.
              </p>
            </div>
          </div>
          <div
            className="lights-42"
            style={{
              marginTop: 20,
              background: '#0B0713',
              borderRadius: 14,
              padding: 22,
              fontSize: 17,
              lineHeight: 1.55,
              color: '#E4DDEE',
            }}
          >
            Hi Sam, your desk is running late and will now arrive on 14 March. Sorry for the wait.
            If that date doesn’t suit, reply here and we’ll sort out another.
          </div>
        </Figure>
        <PauseButton />
      </section>
      <div id="levels" />
      <section className="tint">
        <div className="wrap band">
          <h2 className="display size-l" style={{ maxWidth: '22ch', marginBottom: 22 }}>
            Three levels of AI training
          </h2>
          <p className="copy">Most teams need more than one.</p>
          <div style={{ marginTop: 52 }}>
            <TrainingLevels />
          </div>
        </div>
      </section>
      <section>
        <div className="wrap band">
          <h2 className="display size-l" style={{ maxWidth: '22ch', marginBottom: 22 }}>
            ChatGPT, Copilot or Claude?
          </h2>
          <p className="copy">We’ll train you on whichever you already pay for.</p>
          <div style={{ marginTop: 52 }}>
            <div className="cols-3">
              <IconItem icon="ask" title="ChatGPT training">
                Writing, research and custom GPTs your team can share.
              </IconItem>
              <IconItem icon="grid" title="Microsoft Copilot training">
                Word, Excel, Outlook and Teams, plus GitHub Copilot for developers.
              </IconItem>
              <IconItem icon="doc" title="Claude training">
                Long documents, coding and agents.
              </IconItem>
            </div>
          </div>
        </div>
      </section>
      <section className="tint">
        <div className="wrap band">
          <h2 className="display size-l" style={{ maxWidth: '22ch', marginBottom: 22 }}>
            Rules people can remember
          </h2>
          <p className="copy">
            We help you agree what’s allowed, and who to ask when it isn’t clear.
          </p>
          <div style={{ marginTop: 52 }}>
            <Figure>
              <div className="caption" style={{ marginBottom: 18 }}>
                An example policy. Yours will differ.
              </div>
              <div className="cols-3" style={{ gap: 16 }}>
                <div
                  style={{
                    border: '1px solid #5FE0B0',
                    borderRadius: 16,
                    padding: 20,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      fontWeight: 600,
                      fontSize: 18,
                    }}
                  >
                    <span
                      style={{ width: 12, height: 12, borderRadius: '50%', background: '#5FE0B0' }}
                    />
                    Fine to paste
                  </div>
                  <div className="chip lights-2">Your public web copy</div>
                  <div className="chip lights-17">A blank template</div>
                </div>
                <div
                  style={{
                    border: '1px solid #FFC766',
                    borderRadius: 16,
                    padding: 20,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      fontWeight: 600,
                      fontSize: 18,
                    }}
                  >
                    <span
                      style={{ width: 12, height: 12, borderRadius: '50%', background: '#FFC766' }}
                    />
                    Ask first
                  </div>
                  <div className="chip lights-7">Customer names</div>
                  <div className="chip lights-22">Meeting notes</div>
                </div>
                <div
                  style={{
                    border: '1px solid #FF8FA3',
                    borderRadius: 16,
                    padding: 20,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      fontWeight: 600,
                      fontSize: 18,
                    }}
                  >
                    <span
                      style={{ width: 12, height: 12, borderRadius: '50%', background: '#FF8FA3' }}
                    />
                    Keep out
                  </div>
                  <div className="chip lights-12">Passwords</div>
                  <div className="chip lights-27">Health records</div>
                </div>
              </div>
            </Figure>
          </div>
        </div>
      </section>
      <section className="wrap band">
        <h2 className="display size-l" style={{ marginBottom: 56 }}>
          How a workshop runs
        </h2>
        <div className="cols-3">
          <Item title="Before" number={1}>
            We find the tasks that eat the most time.
          </Item>
          <Item title="On the day" number={2}>
            People work on their own tasks with our help.
          </Item>
          <Item title="Afterwards" number={3}>
            Everyone goes back to work with something they can use.
          </Item>
        </div>
      </section>
      <Questions title="Questions about AI training">
        <Question q="Where do you run AI training?" open>
          In person in Melbourne, and online for teams anywhere in Australia and New Zealand.
        </Question>
        <Question q="Do people need any experience?">
          No. Foundations starts from the beginning.
        </Question>
        <Question q="Is it safe to put company information into AI?">
          It depends on the tool, your account type and its settings, so check those before anyone
          pastes something in.
        </Question>
        <Question q="Which AI tool should we choose?">
          Start with what you pay for. Copilot is easiest if you live in Microsoft 365, while Claude
          and ChatGPT suit teams who write, research or code a lot.
        </Question>
        <Question q="How much does AI training cost?">
          It depends on numbers, levels and how much we tailor it. Tell us about the team and we’ll
          send a price.
        </Question>
        <Question q="Can you build something for us afterwards?">
          Yes. Workshops often turn up a job worth automating.
        </Question>
      </Questions>
      <Talk
        title="Who needs to get better at this?"
        text="Tell us how many people, what they do and which tools you have."
      >
        <Button href="/contact">Ask about a workshop</Button>
        <Button href="/ai-native-crm" outline>
          Custom CRMs
        </Button>
      </Talk>
    </SitePage>
  )
}
