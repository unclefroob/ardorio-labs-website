import {
  Actions,
  Button,
  CompareTable,
  Figure,
  Hero,
  Item,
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

const FILE = '/downloads/psychosocial-risk-register-template.xlsx'
const CODE =
  'https://www.safeworkaustralia.gov.au/doc/model-code-practice-managing-psychosocial-hazards-work'

export default function RiskRegister() {
  return (
    <SitePage page="RiskRegister">
      <Hero
        title="Free psychosocial risk register template"
        kicker="For Excel and Google Sheets"
        intro="One row for each hazard, with room for what staff told you, what you changed and whether it worked."
        note="No sign-up. Checked against official guidance on 29 December 2026. General information and not legal advice."
      >
        <Actions>
          <Button href={FILE} download>
            Download the template
          </Button>
          <Button href="#example" outline>
            See an example
          </Button>
        </Actions>
      </Hero>
      <section className="wrap" style={{ paddingBottom: 110 }}>
        <Figure>
          <div
            style={{ display: 'flex', justifyContent: 'space-between', gap: 16, marginBottom: 20 }}
          >
            <h2 className="display size-m">Job demands in the warehouse</h2>
            <span className="caption">Made-up example</span>
          </div>
          <div className="cols-4" style={{ gap: 14 }}>
            {[
              ['What’s happening', 'Two unfilled roles since June'],
              ['What we heard', 'People are skipping breaks to keep up'],
              ['What we changed', 'Fewer late orders, and two agency staff'],
              ['Did it work?', 'Breaks are back. Look again in March'],
            ].map(([title, text], i) => (
              <div
                key={title}
                className={`chip lights-${[2, 12, 22, 32][i]}`}
                style={{ padding: 18 }}
              >
                {title}
                <div style={{ fontWeight: 400, color: '#D6CDE2', marginTop: 6 }}>{text}</div>
              </div>
            ))}
          </div>
        </Figure>
        <PauseButton />
      </section>
      <Section
        id="example"
        title="What’s in the template"
        intro="The spreadsheet has a blank register, three filled-in examples and the hazard names ready to choose from a list."
        tint
      >
        <CompareTable
          columns={['Column', 'What to write', 'Example']}
          rows={[
            ['Hazard', 'Choose it from the list', 'Job demands'],
            [
              'What’s happening, and where',
              'A plain description, without naming anyone',
              'Warehouse has been two people short since June',
            ],
            ['Who it affects', 'Teams or roles', 'Day shift pickers'],
            [
              'How often, how long, how serious',
              'Look at these together',
              'Daily for three months, with one person off sick',
            ],
            ['Other hazards involved', 'Anything making it worse', 'Poor support on late shifts'],
            [
              'What staff told us',
              'How you asked, and what came back',
              'Team meeting on 4 March. Breaks are being skipped',
            ],
            ['What we do now, and does it work?', 'Be honest', 'Overtime, which isn’t helping'],
            [
              'What we’ll change',
              'Change the work first, and add training if it helps',
              'Move the order cut-off to 2pm',
            ],
            ['Who and by when', 'One name and one date', 'Operations manager, 28 March'],
            ['Review', 'When you’ll check, and what you found', '30 June'],
          ]}
        />
        <div style={{ marginTop: 40 }}>
          <Button href={FILE} download>
            Download the template
          </Button>
        </div>
      </Section>
      <Section title="How to fill it in">
        <div className="cols-4">
          <Item title="Ask people" number={1}>
            Talk to staff and health and safety representatives, and look at sick leave, turnover
            and complaints.
          </Item>
          <Item title="Write down what you find" number={2}>
            Describe the work and not the person. Keep health details and names out of it.
          </Item>
          <Item title="Change something" number={3}>
            Remove the cause if you can. If you can’t, reduce it by changing how the work is done.
          </Item>
          <Item title="Go back and check" number={4}>
            Ask the same people whether it helped, and write that down too.
          </Item>
        </div>
      </Section>
      <Section
        title="What to weigh up when you assess a risk"
        intro={
          <>
            Safe Work Australia’s{' '}
            <Source href="https://www.safeworkaustralia.gov.au/sites/default/files/2026-12/model-whs-regulations-8-december-2026.pdf">
              model regulations
            </Source>{' '}
            point to how long, how often and how severely people are exposed, and to how hazards
            combine. They also cover the design of the work, the workplace, how people behave, and
            the training and supervision they get.
          </>
        }
        tint
      >
        <MoreLink href="/advanta-hr/psychosocial-hazards-examples">
          See all the hazards with examples
        </MoreLink>
      </Section>
      <Section
        title="Free templates from the regulators"
        intro="Ours is meant to be quick to pick up. These are official, and your regulator may have one written for your state."
      >
        <CompareTable
          columns={['', 'What it is']}
          rows={[
            [
              'Safe Work Australia',
              <>
                A register at the back of the <Source href={CODE}>model Code of Practice</Source>
              </>,
            ],
            [
              'WorkSafe Victoria',
              <>
                A{' '}
                <Source href="https://www.worksafe.vic.gov.au/resources/prevention-plans-psychosocial-hazards">
                  prevention plan template
                </Source>{' '}
                for psychosocial hazards
              </>,
            ],
            [
              'SafeWork SA',
              <>
                A{' '}
                <Source href="https://safework.sa.gov.au/__data/assets/pdf_file/0005/1442165/SWSA-guide-and-tool-for-psychosocial-risk-management.pdf">
                  guide and risk management tool
                </Source>{' '}
                from August 2026
              </>,
            ],
          ]}
        />
      </Section>
      <Questions title="Questions about psychosocial risk registers">
        <Question q="Is a psychosocial risk register required by law?" open>
          The national model laws don’t generally ask for one, but the{' '}
          <Source href={CODE}>model Code</Source> says you should record what you did, and without a
          record you’d have to show it another way. Your state may ask for more, so check with your
          regulator.
        </Question>
        <Question q="Can we add psychosocial risks to our existing register?">
          Yes, if it has room for what staff told you and how hazards combine. Many registers only
          have a score, which doesn’t tell you much about a workload problem.
        </Question>
        <Question q="Should we use a risk matrix?">
          You can. A score helps you decide what to do first, but write down why you chose it,
          because the reason is more useful later.
        </Question>
        <Question q="How often should we review it?">
          When something changes, when a new hazard turns up, or when a fix isn’t working. Put a
          date on every row as well so nothing gets forgotten.
        </Question>
      </Questions>
      <Talk
        title="Rather not run it in a spreadsheet?"
        text="Advanta HR keeps short staff surveys and a record of each hazard in one place, with who owns it and what changed. Join for early access."
      >
        <WaitlistForm />
      </Talk>
    </SitePage>
  )
}
