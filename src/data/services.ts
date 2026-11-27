export interface ServiceItem {
  id: string
  pill: string
  headline: string
  bullets: [string, string]
  backTitle: string
  backSummary: string
  deliverables: string[]
  tools: string
  timeline: string
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'fullstack',
    pill: 'Full-stack',
    headline: 'Web apps built end to end',
    bullets: [
      'Fast, responsive web applications',
      'Clean UI connected to live data',
    ],
    backTitle: 'Full-stack web applications',
    backSummary:
      'From the first screen to deployment, built and shipped as one connected product.',
    deliverables: [
      'Responsive Next.js or React front end',
      'Authentication and user flows',
      'Connected data and third-party APIs',
      'Performance optimisation',
      'Deployment and environment setup',
    ],
    tools: 'Next.js, React, TypeScript, Tailwind CSS, Framer Motion',
    // PLACEHOLDER: replace with concrete timeline ranges if desired
    timeline: 'Varies by scope. Agreed in the discovery call.',
  },
  {
    id: 'uiux',
    pill: 'UI/UX',
    headline: 'Interfaces that feel clear',
    bullets: [
      'Research and wireframes',
      'Prototypes and design systems',
    ],
    backTitle: 'UI/UX design',
    backSummary:
      "We map the user's goal first, then design screens that get them there with less effort.",
    deliverables: [
      'User flows and wireframes',
      'High-fidelity screens',
      'Interactive prototype',
      'Reusable component library',
      'Usability review',
    ],
    tools: 'Figma, design tokens, accessibility checks',
    // PLACEHOLDER: replace with concrete timeline ranges if desired
    timeline: 'Varies by scope. Agreed in the discovery call.',
  },
  {
    id: 'automation',
    pill: 'Automation',
    headline: 'Workflows that run themselves',
    bullets: [
      'Workflow and process optimisation',
      'API integrations and AI assistants',
    ],
    backTitle: 'Automation solutions',
    backSummary:
      'Connect your tools, automate repetitive tasks, and turn manual reporting into reliable background workflows.',
    deliverables: [
      'Workflow automation and business process optimisation',
      'App integrations and webhook connections',
      'AI-powered task automation and assistants',
      'Automated data processing, reporting, and notifications',
    ],
    tools: 'Python, AI workflows, webhooks, automation pipelines',
    // PLACEHOLDER: replace with concrete timeline ranges if desired
    timeline: 'Varies by scope. Agreed in the discovery call.',
  },
]

export const TECH_STACK: string[] = [
  'Next.js',
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Framer Motion',
  'Figma',
  'Design Systems',
  'Python',
  'AI Workflows',
  'Webhooks',
]
