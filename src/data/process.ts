export interface ProcessStep {
  number: string
  title: string
  description: string
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description:
      'We align on your goals, users, and constraints. We produce a crisp technical specification and project roadmap so everyone starts from the same page.',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'Prajwal leads visual strategy — high-fidelity wireframes, tokenised design systems, and interactive prototypes ready for feedback.',
  },
  {
    number: '03',
    title: 'Build',
    description:
      'Yashaswi and Prajwal collaborate in code: typed Next.js interfaces, hardened APIs, database schemas, and smooth animations.',
  },
  {
    number: '04',
    title: 'Launch',
    description:
      'We handle production deployment, Lighthouse audits, accessibility verification, and DNS rollout so you go live with confidence.',
  },
  {
    number: '05',
    title: 'Support',
    description:
      'Thirty days of post-launch warranty support — monitoring, minor fixes, and guidance so your product stays healthy from day one.',
  },
]
