/** Title, description and address for each redesigned page. Every page goes after one main search. */
export const pageMeta = {
  Home: {
    path: '/',
    title: 'Custom Software Development Australia | Ardorio',
    description:
      'We make custom CRMs, staff apps, internal tools and new products for Australian businesses. Own the software or subscribe to it, with AI where it helps.',
  },
  Rosterio: {
    path: '/rosterio',
    title: 'Rosterio Rostering Software | Ardorio',
    description:
      'Rosterio checks every shift against the way you read your award before the roster goes out. Made by Ardorio for shift-based businesses in Australia.',
  },
  PathIQ: {
    path: '/pathiq',
    title: 'PathIQ Career Simulations | Ardorio',
    description:
      'Students spend a day in a job with live AI calls, then get matched to degrees. See how Ardorio made PathIQ with its founder.',
  },
  AdvantaHR: {
    path: '/advanta-hr',
    title: 'Psychosocial Risk Management Software | Advanta HR',
    description:
      'Short staff pulse surveys show HR which teams are under strain, with a record of each psychosocial hazard and what was done. Join the waitlist.',
  },
  CustomCRM: {
    path: '/ai-native-crm',
    title: 'Custom CRM Development Australia | Ardorio',
    description:
      'A CRM made around how your team sells, with AI to handle the data entry and follow-ups. Compare custom with off the shelf and see how we do it.',
    ogImage: '/og-ai-native-crm.png',
  },
  AITraining: {
    path: '/services/training',
    title: 'AI Training for Employees | ChatGPT, Copilot, Claude',
    description:
      'Hands-on AI workshops in Melbourne, or online across Australia and New Zealand. Three levels, from first prompts to building agents.',
  },
  AppIdea: {
    path: '/services/mvp',
    title: 'I Have an App Idea, Where Do I Start? | Ardorio',
    description:
      'Six steps from an app idea to an MVP, including what you can do before paying anyone, and how PathIQ went from an idea to launch.',
  },
  PeopleAtWork: {
    path: '/advanta-hr/people-at-work-survey-replacement',
    title: 'People at Work Survey Replacement Options | Advanta HR',
    description:
      'The People at Work survey closed on 2 October 2026. See what employers still have to do and compare the alternatives, including the free ones.',
  },
  CustomVsOffTheShelf: {
    path: '/guides/custom-software-vs-off-the-shelf',
    title: 'Custom Software vs Off the Shelf | Ardorio',
    description:
      'When to buy software and when to build it, with a side-by-side comparison, real examples and five questions to ask before you decide.',
  },
} satisfies Record<string, { path: string; title: string; description: string; ogImage?: string }>

export type PageName = keyof typeof pageMeta
