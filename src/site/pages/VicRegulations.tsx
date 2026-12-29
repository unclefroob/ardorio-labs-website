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
import WaitlistForm from '../WaitlistForm'

const REGS =
  'https://content.legislation.vic.gov.au/sites/default/files/2025-12/25-103sra001-authorised.PDF'
const FAQ =
  'https://www.worksafe.vic.gov.au/psychological-health-regulations-frequently-asked-questions'
const CODE_USE =
  'https://www.worksafe.vic.gov.au/compliance-code-psychological-health-how-use-compliance-code'
const CODE_RISKS =
  'https://www.worksafe.vic.gov.au/compliance-code-psychological-health-part-3-step-4-review-risk-controls'

export default function VicRegulations() {
  return (
    <SitePage page="VicRegulations">
      <Hero
        title="Victoria’s psychosocial regulations in plain English"
        kicker="Occupational Health and Safety (Psychological Health) Regulations 2025"
        intro="Since 1 December 2025, Victorian employers have had to find psychosocial hazards, deal with the risks and check that what they did is working."
        note="Checked on 29 December 2026. This is a summary and not legal advice, so read WorkSafe Victoria’s guidance or ask a lawyer about your situation."
      >
        <Actions>
          <Button href="#duties">What you have to do</Button>
          <Button href={FAQ} outline>
            WorkSafe’s own FAQ
          </Button>
        </Actions>
      </Hero>
      <section className="wrap" style={{ paddingBottom: 110 }}>
        <Figure>
          <div className="dates">
            {[
              ['February 2022', 'A draft goes out for public comment', 'lights-7'],
              ['1 December 2025', 'The regulations and compliance code take effect', 'lights-17'],
              ['Now', 'Employers have to be managing the risks', 'lights-27'],
            ].map(([date, text, lights]) => (
              <div key={date} className={lights}>
                <div className="display" style={{ fontSize: 23 }}>
                  {date}
                </div>
                <p style={{ margin: '8px 0 0', color: '#D6CDE2', lineHeight: 1.5 }}>{text}</p>
              </div>
            ))}
          </div>
        </Figure>
        <PauseButton />
      </section>
      <Section
        id="duties"
        title="What employers have to do"
        intro={
          <>
            These come from <Source href={REGS}>the regulations</Source>, which set the duties out
            so far as is reasonably practicable.
          </>
        }
        tint
      >
        <div className="cols-3">
          <Item title="Find the hazards" number={1}>
            Identify the psychosocial hazards in your workplace.
          </Item>
          <Item title="Deal with the risk" number={2}>
            Remove it. If you can’t, reduce it by changing how the work is managed, set up or done.
          </Item>
          <Item title="Review what you did" number={3}>
            Check it at the times the regulations name, and change it if it isn’t working.
          </Item>
        </div>
      </Section>
      <Section
        title="Training can’t be the main fix"
        intro={
          <>
            Under <Source href={REGS}>regulation 15</Source> you can only rely on information,
            instruction or training alone when nothing else is reasonably practicable. If you use it
            alongside other changes, it can’t be the main one. A resilience webinar won’t fix a
            roster that’s two people short.
          </>
        }
      >
        <div className="cols-2" style={{ alignItems: 'start' }}>
          <ListColumn title="Changes to the work">
            <li>Filling the roles or cutting the workload</li>
            <li>A second person on late shifts</li>
            <li>Clear priorities from one manager</li>
          </ListColumn>
          <ListColumn title="Information and training" blue>
            <li>A session on handling angry customers</li>
            <li>A poster about the support line</li>
            <li>An online module on respectful behaviour</li>
          </ListColumn>
        </div>
      </Section>
      <Section
        title="When you have to review"
        intro={
          <>
            <Source href={REGS}>Regulation 16</Source> lists the times to go back over your
            controls, and revise them if needed.
          </>
        }
        tint
      >
        <CompareTable
          columns={['', 'For example']}
          rows={[
            [
              'Before a change that could affect the risk',
              'A restructure or a new rostering system',
            ],
            [
              'When there’s new information about a hazard',
              'A survey shows one team is struggling',
            ],
            [
              'When someone reports a psychological injury or a hazard',
              'An employee, or a person speaking for them, tells you',
            ],
            [
              'After a notifiable incident involving a psychosocial hazard',
              'One you have to report to WorkSafe',
            ],
            [
              'When the controls aren’t good enough for any other reason',
              'People are still skipping breaks',
            ],
            [
              'When a health and safety representative asks',
              'They can ask when they reasonably believe one of these applies',
            ],
          ]}
        />
      </Section>
      <Section title="What you don’t have to do">
        <div className="cols-2">
          <Item title="Write a prevention plan">
            <Source href={FAQ}>WorkSafe says</Source> they aren’t mandatory, though it encourages
            employers to use its template.
          </Item>
          <Item title="Send regular complaint reports">
            The{' '}
            <Source href="https://www.worksafe.vic.gov.au/news/2022-02/psychological-health-regulations-open-comment">
              2022 draft
            </Source>{' '}
            proposed this for some employers and it isn’t in the final regulations. You still have
            to tell WorkSafe about notifiable incidents.
          </Item>
        </div>
        <p className="copy" style={{ marginTop: 40 }}>
          Keep records anyway. The compliance code says{' '}
          <Source href={CODE_RISKS}>employers should</Source>, and a risk register is one of the
          ways it suggests.
        </p>
        <div style={{ marginTop: 20 }}>
          <MoreLink href="/advanta-hr/psychosocial-risk-register-template">
            Download our free register
          </MoreLink>
        </div>
      </Section>
      <Questions title="Questions about the Victorian regulations">
        <Question q="Do they apply to small businesses?" open>
          They apply to employers in Victoria, and there’s no exemption for small ones in the
          regulations. What’s reasonably practicable will differ between a café and a hospital.
        </Question>
        <Question q="Which hazards do they name?">
          Examples include high or low job demands, low job control, poor support, bullying, sexual
          harassment, aggression or violence, exposure to traumatic events or content, and remote or
          isolated work. The examples in <Source href={REGS}>regulation 4</Source> aren’t the only
          hazards that count.
        </Question>
        <Question q="Is the compliance code compulsory?">
          No. <Source href={CODE_USE}>WorkSafe explains</Source> that if you follow it you’re taken
          to have complied with the duties it covers, and that not following it can be used as
          evidence.
        </Question>
        <Question q="Do we have to involve staff?">
          Yes. Victorian law already requires employers to consult employees on health and safety,
          and these regulations say how health and safety representatives take part.
        </Question>
        <Question q="What about other states?">
          Every other state and territory has its own rules, and most are based on the national
          model laws. Start with your own regulator’s website.
        </Question>
      </Questions>
      <Talk
        title="Hear when Advanta HR launches"
        text="Keep each hazard, what you changed and when you checked it in one place. What you do stays your decision."
      >
        <WaitlistForm />
      </Talk>
    </SitePage>
  )
}
