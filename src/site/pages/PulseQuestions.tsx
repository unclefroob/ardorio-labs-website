import {
  Actions,
  Button,
  CompareTable,
  Figure,
  Hero,
  Item,
  ListColumn,
  MoreLink,
  PauseButton,
  Question,
  Questions,
  Section,
  SitePage,
  Source,
  Talk,
} from '../components'
import { Link } from 'react-router-dom'
import WaitlistForm from '../WaitlistForm'

const CODE =
  'https://www.safeworkaustralia.gov.au/doc/model-code-practice-managing-psychosocial-hazards-work'

export default function PulseQuestions() {
  return (
    <SitePage page="PulseQuestions">
      <Hero
        title="Employee pulse survey questions you can copy"
        kicker="Pulse survey questions and examples"
        intro="Pick four, ask them the same way each time, and tell people what you did with the answers."
        note="We wrote these questions, so use them however you like. They haven’t been scientifically tested. We make Advanta HR."
      >
        <Actions>
          <Button href="#questions">Get the questions</Button>
          <Button href="#four" outline>
            Just give me four
          </Button>
        </Actions>
      </Hero>
      <section id="four" className="wrap" style={{ paddingBottom: 110 }}>
        <Figure>
          <h2 className="display size-m">Four to start with</h2>
          <div className="caption" style={{ margin: '4px 0 20px' }}>
            Answer each one with never, sometimes, often or always
          </div>
          <div style={{ display: 'grid', gap: 12 }}>
            {[
              'This week, I could get my work done in my normal hours.',
              'I knew what I was meant to be working on.',
              'I had a say in how I did my work.',
              'Someone helped when I needed it.',
            ].map((q, i) => (
              <div key={q} className={`chip lights-${[2, 12, 22, 32][i]}`}>
                {q}
              </div>
            ))}
          </div>
        </Figure>
        <PauseButton />
      </section>
      <Section
        id="questions"
        title="Questions by topic"
        intro={
          <>
            The topics follow Safe Work Australia’s{' '}
            <Source href="https://www.safeworkaustralia.gov.au/safety-topic/managing-health-and-safety/mental-health/psychosocial-hazards">
              list of psychosocial hazards
            </Source>
            , so an unhappy answer points to something you can change.
          </>
        }
        tint
      >
        <CompareTable
          columns={['Topic', 'Ask', 'Why it’s worth asking']}
          rows={[
            [
              'Workload',
              'I could finish my work without skipping breaks or staying late.',
              'It’s about hours, which you can check',
            ],
            [
              'Control',
              'I could choose the order I did things in.',
              'Small choices make a heavy week easier',
            ],
            [
              'Support',
              'I could reach my manager when I needed them.',
              'It finds gaps on late and weekend shifts',
            ],
            ['Role clarity', 'I knew which job came first.', 'A low score often means two bosses'],
            [
              'Change',
              'I heard about changes before they affected me.',
              'Useful in the weeks around a new system',
            ],
            ['Recognition', 'Someone noticed when I did good work.', 'Cheap to fix once you know'],
            [
              'Fairness',
              'Shifts and tasks were shared out fairly.',
              'People leave over this without saying so',
            ],
            [
              'Safety from abuse',
              'I felt safe from abuse by customers or colleagues.',
              'Show people where to get help next to this one',
            ],
            [
              'Conflict',
              'My team sorted out disagreements without it getting personal.',
              'It picks up tension before a complaint',
            ],
            [
              'Anything else',
              'What’s one thing that would make next week better?',
              'The most useful answers are usually here',
            ],
          ]}
        />
      </Section>
      <Section title="Better ways to ask">
        <div className="cols-2" style={{ alignItems: 'start' }}>
          <ListColumn title="Ask">
            <li>About this week or this fortnight</li>
            <li>One thing at a time</li>
            <li>About work, which you can change</li>
          </ListColumn>
          <ListColumn title="Avoid" blue>
            <li>“Are you happy?”, because you won’t know what to do next</li>
            <li>“Is your manager supportive and fair?”, which is two questions</li>
            <li>Questions about someone’s health or diagnosis</li>
          </ListColumn>
        </div>
      </Section>
      <Section title="Keep the answers private" tint>
        <div className="cols-3">
          <Item title="Hide small groups">
            The{' '}
            <Source href="https://www.apsc.gov.au/sites/default/files/2025-03/2025%20Census%20Participant%20FAQs%20-%20accessible%20version_0.pdf">
              2025 public service census
            </Source>{' '}
            showed nothing for groups under 10. Advanta HR waits for five answers, and you may want
            more for sensitive questions.
          </Item>
          <Item title="Don’t ask who they are">
            A role, a site and an age group can be enough to work out who said something.
          </Item>
          <Item title="Say what managers will see">
            Tell people before they answer, in the survey itself.
          </Item>
        </div>
      </Section>
      <Section
        title="A survey is only the start"
        intro={
          <>
            Safe Work Australia’s <Source href={CODE}>model Code</Source> says surveys can’t replace
            the ways you’ve agreed to consult workers, unless they agree to it. Use the results to
            start a conversation, make a change and report back.
          </>
        }
      >
        <MoreLink href="/advanta-hr/psychosocial-risk-register-template">
          Record what you change in our free register
        </MoreLink>
      </Section>
      <Questions title="Questions about pulse surveys">
        <Question q="How often should you run a pulse survey?" open>
          As often as you can act on it. Once a fortnight or once a month suits many teams. If
          nothing changed since the last one, fix something before you ask again.
        </Question>
        <Question q="How many questions should a pulse survey have?">
          Four or five, so it takes about a minute. Keep the same few each time so you can compare,
          and swap one when you want to look into something.
        </Question>
        <Question q="What’s a good response rate?">
          The UK’s safety regulator treats anything{' '}
          <Source href="https://www.hse.gov.uk/stress/assets/docs/indicatortoolmanual.pdf">
            under half
          </Source>{' '}
          as a rough guide only for its own stress survey. A falling rate is worth asking about,
          since it often means people don’t think anything will change.
        </Question>
        <Question q="Do pulse surveys work for a very small team?">
          Not well, because everyone can guess who said what. With fewer than about 10 people,
          regular conversations will tell you more.
        </Question>
        <Question q="Is there an Australian government survey we can use?">
          The free People at Work survey closed in 2026.{' '}
          <Link to="/advanta-hr/people-at-work-survey-replacement" className="source">
            We’ve compared the alternatives
          </Link>
          .
        </Question>
      </Questions>
      <Talk
        title="Let Advanta HR send it"
        text="Advanta HR sends a short survey, keeps names private and shows which teams need a hand. Join for early access."
      >
        <WaitlistForm />
      </Talk>
    </SitePage>
  )
}
