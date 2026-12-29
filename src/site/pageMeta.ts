export interface PageMeta {
  /** What the page is, which decides the details search engines are given about it. */
  kind: 'home' | 'product' | 'service' | 'guide' | 'hub'
  /** Short name for breadcrumbs and links. */
  name: string
  path: string
  title: string
  description: string
  ogImage?: string
}

/** The day the guides were last checked. Change it only when the content has been checked again. */
export const GUIDES_CHECKED = '2026-12-29'

/** Title, description and address for each redesigned page. Every page goes after one main search. */
export const pageMeta = {
  Home: {
    kind: 'home',
    name: 'Home',
    path: '/',
    title: 'Custom Software Development Australia | Ardorio',
    description:
      'We make custom CRMs, staff apps, internal tools and new products for Australian businesses. Own the software or subscribe to it, with AI where it helps.',
  },
  Rosterio: {
    kind: 'product',
    name: 'Rosterio',
    path: '/rosterio',
    title: 'Rosterio Rostering Software | Ardorio',
    description:
      'Rosterio checks every shift against the way you read your award before the roster goes out. Made by Ardorio for shift-based businesses in Australia.',
  },
  PathIQ: {
    kind: 'product',
    name: 'PathIQ',
    path: '/pathiq',
    title: 'PathIQ Career Simulations | Ardorio',
    description:
      'Students spend a day in a job with live AI calls, then get matched to degrees. See how Ardorio made PathIQ with its founder.',
  },
  AdvantaHR: {
    kind: 'product',
    name: 'Advanta HR',
    path: '/advanta-hr',
    title: 'Psychosocial Risk Management Software | Advanta HR',
    description:
      'Short staff pulse surveys show HR which teams are under strain, with a record of each psychosocial hazard and what was done. Join the waitlist.',
  },
  CustomCRM: {
    kind: 'service',
    name: 'Custom CRMs',
    path: '/ai-native-crm',
    title: 'Custom CRM Development Australia | Ardorio',
    description:
      'A CRM made around how your team sells, with AI to handle the data entry and follow-ups. Compare custom with off the shelf and see how we do it.',
    ogImage: '/og-ai-native-crm.png',
  },
  AITraining: {
    kind: 'service',
    name: 'AI training',
    path: '/services/training',
    title: 'AI Training for Employees | ChatGPT, Copilot, Claude',
    description:
      'Hands-on AI workshops in Melbourne, or online across Australia and New Zealand. Three levels, from first prompts to building agents.',
  },
  AppIdea: {
    kind: 'service',
    name: 'App ideas and MVPs',
    path: '/services/mvp',
    title: 'I Have an App Idea, Where Do I Start? | Ardorio',
    description:
      'Six steps from an app idea to an MVP, including what you can do before paying anyone, and how PathIQ went from an idea to launch.',
  },
  PeopleAtWork: {
    kind: 'guide',
    name: 'People at Work survey replacement',
    path: '/advanta-hr/people-at-work-survey-replacement',
    title: 'People at Work Survey Replacement Options | Advanta HR',
    description:
      'The People at Work survey closed on 2 October 2026. See what employers still have to do and compare the alternatives, including the free ones.',
  },
  CustomVsOffTheShelf: {
    kind: 'guide',
    name: 'Custom software vs off the shelf',
    path: '/guides/custom-software-vs-off-the-shelf',
    title: 'Custom Software vs Off the Shelf | Ardorio',
    description:
      'When to buy software and when to build it, with a side-by-side comparison, real examples and five questions to ask before you decide.',
  },
  StaffApps: {
    kind: 'service',
    name: 'Staff apps and intranets',
    path: '/services/staff-apps',
    title: 'Custom Intranet and Staff App Development | Ardorio',
    description:
      'Rosters, leave, forms, policies and news in one staff app or intranet, showing each person only what they need. Made for Australian businesses.',
  },
  SpreadsheetToApp: {
    kind: 'service',
    name: 'Spreadsheet to web app',
    path: '/services/spreadsheet-to-app',
    title: 'Turn an Excel Spreadsheet Into a Web App | Ardorio',
    description:
      'When an Excel file or Access database is running the business, we turn it into a web app your whole team can use at once, with your data brought across.',
  },
  AIAutomation: {
    kind: 'service',
    name: 'AI automation',
    path: '/services/applied-ai',
    title: 'AI Automation for Small Business Australia | Ardorio',
    description:
      'Examples of AI automation for small businesses, the jobs to keep with a person, and how we connect AI to the systems you already use.',
  },
  ClientPortals: {
    kind: 'service',
    name: 'Client portals',
    path: '/services/client-portals',
    title: 'Client Portal Development for Small Business | Ardorio',
    description:
      'Give clients one place to see progress, approve work, share files and find invoices. Custom client portals that connect to the systems you already use.',
  },
  SoftwareCost: {
    kind: 'guide',
    name: 'What custom software costs',
    path: '/guides/custom-software-cost',
    title: 'How Much Does Custom Software Cost in Australia? | Ardorio',
    description:
      'What pushes the price of custom software up or down, what to ask for in a quote, and how to compare two quotes that look nothing alike.',
  },
  ChooseCompany: {
    kind: 'guide',
    name: 'Choosing a software company',
    path: '/guides/how-to-choose-a-software-development-company',
    title: 'How to Choose a Software Development Company | Ardorio',
    description:
      'Ten questions to ask a software development company before you sign, what a good answer sounds like, and the warning signs to walk away from.',
  },
  Hazards: {
    kind: 'guide',
    name: 'Psychosocial hazards with examples',
    path: '/advanta-hr/psychosocial-hazards-examples',
    title: 'Psychosocial Hazards List With Examples | Advanta HR',
    description:
      'The psychosocial hazards Safe Work Australia lists, each with an everyday workplace example and a first thing to look at. Free to use.',
  },
  RiskRegister: {
    kind: 'guide',
    name: 'Psychosocial risk register template',
    path: '/advanta-hr/psychosocial-risk-register-template',
    title: 'Psychosocial Risk Register Template, Free | Advanta HR',
    description:
      'Download a free psychosocial risk register template for Excel or Google Sheets, with filled-in examples. No sign-up and no email needed.',
  },
  VicRegulations: {
    kind: 'guide',
    name: 'Victoria’s psychosocial regulations',
    path: '/advanta-hr/psychosocial-regulations-victoria',
    title: 'Psychosocial Regulations Victoria, Explained | Advanta HR',
    description:
      'What Victoria’s psychological health regulations ask of employers, in plain English, with links to WorkSafe Victoria’s own guidance.',
  },
  PulseQuestions: {
    kind: 'guide',
    name: 'Pulse survey questions',
    path: '/advanta-hr/pulse-survey-questions',
    title: 'Employee Pulse Survey Questions to Copy | Advanta HR',
    description:
      'Employee pulse survey questions you can copy, grouped by what each one tells you, with advice on how often to ask and keeping answers private.',
  },
  Guides: {
    kind: 'hub',
    name: 'Guides',
    path: '/guides',
    title: 'Business Software and Workplace Guides | Ardorio',
    description:
      'Plain-English guides to buying or building business software, starting an app, and managing psychosocial risk at work in Australia.',
  },
} satisfies Record<string, PageMeta>

export type PageName = keyof typeof pageMeta

/** What to read next, shown at the foot of a page. */
export const related: Partial<Record<PageName, PageName[]>> = {
  CustomCRM: ['SpreadsheetToApp', 'ClientPortals', 'SoftwareCost'],
  AITraining: ['AIAutomation', 'StaffApps', 'ChooseCompany'],
  AppIdea: ['SoftwareCost', 'ChooseCompany', 'PathIQ'],
  StaffApps: ['ClientPortals', 'AIAutomation', 'CustomVsOffTheShelf'],
  SpreadsheetToApp: ['CustomCRM', 'SoftwareCost', 'CustomVsOffTheShelf'],
  AIAutomation: ['AITraining', 'CustomCRM', 'SpreadsheetToApp'],
  ClientPortals: ['CustomCRM', 'StaffApps', 'SoftwareCost'],
  SoftwareCost: ['ChooseCompany', 'CustomVsOffTheShelf', 'AppIdea'],
  ChooseCompany: ['SoftwareCost', 'CustomVsOffTheShelf', 'AppIdea'],
  CustomVsOffTheShelf: ['SoftwareCost', 'ChooseCompany', 'SpreadsheetToApp'],
  AdvantaHR: ['Hazards', 'RiskRegister', 'VicRegulations'],
  Hazards: ['RiskRegister', 'PulseQuestions', 'VicRegulations'],
  RiskRegister: ['Hazards', 'VicRegulations', 'PeopleAtWork'],
  VicRegulations: ['RiskRegister', 'Hazards', 'PeopleAtWork'],
  PulseQuestions: ['Hazards', 'PeopleAtWork', 'RiskRegister'],
  PeopleAtWork: ['PulseQuestions', 'RiskRegister', 'VicRegulations'],
}
