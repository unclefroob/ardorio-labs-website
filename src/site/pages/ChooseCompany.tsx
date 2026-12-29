import {
  Actions,
  Button,
  CompareTable,
  Figure,
  Hero,
  Item,
  ListColumn,
  PauseButton,
  Question,
  Questions,
  Section,
  SitePage,
  Talk,
} from '../components'

export default function ChooseCompany() {
  return (
    <SitePage page="ChooseCompany">
      <Hero
        title="How to choose a software development company"
        kicker="Ten questions to ask before you sign"
        intro="Meet the people doing the work, get the ownership in writing, and start with something small."
        note="We’re a software company, so ask us these too."
      >
        <Actions>
          <Button href="#questions">See the ten questions</Button>
          <Button href="#warnings" outline>
            Warning signs
          </Button>
        </Actions>
      </Hero>
      <section className="wrap" style={{ paddingBottom: 110 }}>
        <Figure>
          <h2 className="display size-m" style={{ marginBottom: 20 }}>
            If you only check four things
          </h2>
          <div className="cols-2" style={{ gap: 14 }}>
            {[
              'We’ve met who’s doing the work',
              'We’ve spoken to a past client',
              'The contract says who owns the code',
              'We’ll see something working early',
            ].map((x, i) => (
              <div
                key={x}
                className={`chip lights-${[2, 12, 22, 32][i]}`}
                style={{ display: 'flex', gap: 14, alignItems: 'center' }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="11" fill="#5A1FC0" />
                  <path d="m7 12.5 3.3 3.2L17 9" stroke="#fff" strokeWidth="2.2" />
                </svg>
                {x}
              </div>
            ))}
          </div>
        </Figure>
        <PauseButton />
      </section>
      <Section id="questions" title="Questions to ask a software development company" tint>
        <CompareTable
          columns={['', 'Ask', 'A good answer sounds like']}
          rows={[
            [
              '1. The team',
              'Who will do the work, and can we meet them?',
              'Names, and a call with them before you sign',
            ],
            [
              '2. Past work',
              'What have you made that’s still in use?',
              'Something you can open, and a client you can ring',
            ],
            [
              '3. Fit',
              'When would you tell us not to build this?',
              'A real example of when they said so',
            ],
            [
              '4. Ownership',
              'Who owns the code and the data?',
              'A plain sentence that’s also in the contract',
            ],
            ['5. Price', 'What isn’t included?', 'A list, without being pushed for it'],
            [
              '6. Changes',
              'What happens when we change our minds?',
              'How a change gets priced and who approves it',
            ],
            [
              '7. Progress',
              'When will we first use something?',
              'Weeks into the work and well before the end',
            ],
            [
              '8. Security',
              'Who can see our information, and where is it kept?',
              'Specific people, a country and how access is removed',
            ],
            [
              '9. Support',
              'Who do we call when it breaks?',
              'A person, the hours they work and what it costs',
            ],
            [
              '10. Leaving',
              'How would another company take over?',
              'You’d get the code, the passwords and notes on how it works',
            ],
          ]}
        />
      </Section>
      <Section id="warnings" title="What to be wary of">
        <div className="cols-2" style={{ alignItems: 'start' }}>
          <ListColumn title="Good signs">
            <li>They ask about your business before the technology</li>
            <li>They suggest a smaller first version than you asked for</li>
            <li>They tell you what they don’t do</li>
          </ListColumn>
          <ListColumn title="Warning signs" blue>
            <li>A firm price after one short call</li>
            <li>You only ever speak to a salesperson</li>
            <li>They won’t say where the work is done or who does it</li>
            <li>Full payment before you’ve seen anything</li>
          </ListColumn>
        </div>
      </Section>
      <Section title="Freelancer, local company or overseas team?" tint>
        <div className="cols-3">
          <Item title="Freelancer">
            Good value for a small, clear job. Have a plan for when they’re sick, busy or gone.
          </Item>
          <Item title="Australian company">
            You can meet, and you share working hours and Australian contract law. Hourly rates are
            usually higher.
          </Item>
          <Item title="Overseas team">
            Often cheaper by the hour. You’ll need someone here who can write clear instructions and
            check the work.
          </Item>
        </div>
      </Section>
      <Section title="Try them on something small first">
        <p className="copy">
          Pay for a short first piece, such as a plan with clickable screens or one working feature.
          You’ll learn how they communicate and whether they listen, and you should be able to take
          what you paid for to someone else.
        </p>
      </Section>
      <Questions title="More questions about choosing">
        <Question q="How many companies should we speak to?" open>
          Three is usually enough. Give each one the same short description of the problem so the
          answers can be compared.
        </Question>
        <Question q="Should we write a detailed specification first?">
          A page describing the problem, who has it and what you’ve tried is more useful. A good
          company will help you work out the detail.
        </Question>
        <Question q="Does the company need experience in our industry?">
          It helps with the jargon. Experience with your kind of problem matters more, like complex
          rules, old data or lots of people in the field.
        </Question>
        <Question q="Who should own the code?">
          If you’re paying for all of it, you should. If you’re paying less up front and
          subscribing, the company will often keep it, so check you can get your data out.
        </Question>
      </Questions>
      <Talk
        title="Put us through it"
        text="Bring the ten questions. You’ll be talking to the people who’d do the work."
      >
        <Button href="/contact?type=call">Book a call</Button>
        <Button href="/work" outline>
          See our work
        </Button>
      </Talk>
    </SitePage>
  )
}
