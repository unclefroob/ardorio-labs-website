import { Actions, Button, Hero, PageCards, Section, SitePage, Talk } from '../components'

export default function Guides() {
  return (
    <SitePage page="Guides">
      <Hero
        title="Guides you can use without us"
        kicker="Business software and workplace guides"
        intro="Straight answers on buying or building software, and on managing psychosocial risk at work."
      >
        <Actions>
          <Button href="#software">Software guides</Button>
          <Button href="#workplace" outline>
            Workplace guides
          </Button>
        </Actions>
      </Hero>
      <Section id="software" title="Buying or building software" tint>
        <PageCards
          pages={[
            'SoftwareCost',
            'ChooseCompany',
            'CustomVsOffTheShelf',
            'AppIdea',
            'SpreadsheetToApp',
            'AIAutomation',
          ]}
        />
      </Section>
      <Section id="workplace" title="Psychosocial risk at work">
        <PageCards
          pages={['Hazards', 'RiskRegister', 'VicRegulations', 'PulseQuestions', 'PeopleAtWork']}
        />
      </Section>
      <Talk
        title="Got a question we haven’t answered?"
        text="Ask us. It might become the next guide."
      >
        <Button href="/contact">Ask a question</Button>
      </Talk>
    </SitePage>
  )
}
