export interface Founder {
  id: string
  name: string
  role: string
  monogram: string
  portrait: string
  bio: string
  specialties: string[]
  socials: {
    github: string
    linkedin: string
    portfolioOrBehance?: string
  }
}

export interface Project {
  id: string
  slug: string
  title: string
  subtitle: string
  category: ('Full-Stack' | 'UI/UX' | 'AI' | 'Web App')[]
  featured: boolean
  roles: {
    yashaswi: string
    prajwal: string
  }
  stack: string[]
  githubUrl?: string
  liveUrl?: string
  outcome: string
  metrics: {
    label: string
    value: string
  }[]
  problem: string
  approach: {
    summary: string
    architectureNotes: string[]
    designTokens: string[]
  }
  craft: {
    summary: string
    desktopFeatures: string[]
    mobileFeatures: string[]
  }
  palette: {
    primary: string
    accent: string
    surface: string
  }
}

export interface ServicePillar {
  id: string
  owner: string
  title: string
  badge: string
  subtitle: string
  startingQuote: {
    inr: string
    usd: string
  }
  deliverables: string[]
  contactScopeKey: string
}

export interface SkillCategory {
  title: string
  skills: string[]
}

export interface ProcessStep {
  step: string
  title: string
  timeline: string
  description: string
  deliverables: string[]
}

export interface Testimonial {
  id: string
  quote: string
  author: string
  role: string
  organization: string
  isPlaceholder: boolean
}

export const STUDIO_META = {
  name: 'Yashaswi PM × Prajwal T Raj',
  tagline: 'Full-stack engineering and thoughtful UI/UX design—building fast, intentional digital products from zero to launch.',
  studioName: 'Yashaswi & Prajwal Studio',
  establishedYear: '2026',
  email: 'prajwaltraj1ga23ai034@gmail.com',
  phone: '+91 98765 43210',
  location: 'Bengaluru, India • Available Worldwide',
  profilePdfUrl: '/resume/studio-profile.pdf',
}

export const FOUNDERS: Record<'yashaswi' | 'prajwal', Founder> = {
  yashaswi: {
    id: 'ypm',
    name: 'Yashaswi PM',
    role: 'Full-Stack Developer & AI Engineer',
    monogram: 'YPM',
    portrait: '/images/yashaswi.jpg',
    bio: 'Yashaswi PM is a full-stack developer and AI engineer focused on building resilient web applications, scalable APIs, and data-driven products. Experienced in turning complex algorithmic systems into reliable production software, Yashaswi bridges backend engineering with real-world product execution.',
    specialties: ['Scalable Backend APIs', 'AI/ML Model Pipelines', 'Distributed Systems', 'Relational & NoSQL Databases', 'Containerization'],
    socials: {
      github: 'https://github.com/Prajwaltraj',
      linkedin: 'https://www.linkedin.com/in/prajwaltraj/',
    },
  },
  prajwal: {
    id: 'ptr',
    name: 'Prajwal T Raj',
    role: 'Full-Stack Developer, AI/ML Engineer, UI/UX Designer & Product Architect',
    monogram: 'PTR',
    portrait: '/images/prajwal.jpg',
    bio: 'Prajwal T Raj is a UI/UX designer and product-focused engineer who crafts clean interfaces, cohesive design systems, and high-converting web experiences. With a strong foundation in AI, frontend engineering, and visual communication, Prajwal ensures every screen feels intuitive, fast, and intentional.',
    specialties: ['UI/UX Product Architecture', 'Design Systems & Figma', 'Next.js & Frontend Engineering', 'Interactive Motion', 'Explainable AI Interfaces'],
    socials: {
      github: 'https://github.com/Prajwaltraj',
      linkedin: 'https://www.linkedin.com/in/prajwaltraj/',
      portfolioOrBehance: 'https://github.com/Prajwaltraj',
    },
  },
}

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    slug: 'travel-sathiii',
    title: 'Travel-Sathiii',
    subtitle: 'Conversational AI travel planner with voice synthesis and real-time smart itinerary generation.',
    category: ['Full-Stack', 'AI'],
    featured: true,
    roles: {
      yashaswi: 'Full-Stack Architecture & API Integration',
      prajwal: 'Lead UI/UX, Audio Waveform & Frontend',
    },
    stack: ['React', 'FastAPI', 'Gemini API', 'Ollama', 'Tailwind CSS', 'Web Speech API'],
    githubUrl: 'https://github.com/Prajwaltraj/Travel-Sathiii',
    outcome: 'Cut end-to-end trip itinerary planning from 45 minutes to under 30 seconds.',
    metrics: [
      { label: 'Planning Time', value: '< 30s' },
      { label: 'Itinerary Automation', value: '100%' },
      { label: 'Usability Score', value: '4.9/5' },
    ],
    problem: 'Traditional travel planning involves fragmented research across dozens of browser tabs, disjointed map pins, and hours spent comparing hotel options and transit routes without cohesive narrative synthesis.',
    approach: {
      summary: 'Engineered a dual-engine AI pipeline: Google Gemini API for high-level spatial itinerary generation paired with Ollama local model inference, wrapped in a tactile, voice-interactive UI with real-time speech synthesis.',
      architectureNotes: [
        'FastAPI asynchronous gateway managing Gemini 1.5 streaming tokens and Ollama fallback endpoints',
        'Stateful session storage for multi-turn iterative itinerary refining',
        'Custom Web Speech API pipeline with automatic microphone gain calibration and offline cues',
      ],
      designTokens: [
        'Background: Warm Sand (#F6F4EE)',
        'Primary: Slate Indigo (#1E293B)',
        'Accent: Horizon Amber (#F59E0B)',
        'Motion: Spring physics for interactive itinerary drawer cards',
      ],
    },
    craft: {
      summary: 'Paired desktop multi-column day planner layout with mobile voice-first card swipe experience, custom audio waveform equalizer, and high-contrast editorial typography.',
      desktopFeatures: [
        'Split-pane interactive map overview with synchronous day-by-day itinerary timeline',
        'One-click markdown and PDF itinerary exporter with custom print stylesheets',
        'Live weather and budget estimator widgets embedded in each activity block',
      ],
      mobileFeatures: [
        'Bottom-sheet floating microphone control with haptic tactile response',
        'Offline cached itinerary view for traveler connectivity deadzones',
      ],
    },
    palette: {
      primary: '#1E293B',
      accent: '#F59E0B',
      surface: '#FAF8F5',
    },
  },
  {
    id: 'p2',
    slug: 'cbc-2-0-national-hackathon-platform',
    title: 'CBC 2.0 — National Hackathon Platform',
    subtitle: 'High-traffic national hackathon website & registration portal for Global Academy of Technology.',
    category: ['UI/UX', 'Web App'],
    featured: true,
    roles: {
      yashaswi: 'Operations, Registration Pipeline & Backend',
      prajwal: 'Lead UI/UX Designer & Edge Frontend Engineer',
    },
    stack: ['React', 'Tailwind CSS', 'Cloudflare Pages', 'Framer Motion'],
    liveUrl: 'https://cbc-2.pages.dev',
    outcome: 'Handled 500+ student registrations with 99/100 mobile Lighthouse score.',
    metrics: [
      { label: 'Student Registrations', value: '500+' },
      { label: 'Mobile Lighthouse', value: '99/100' },
      { label: 'Peak Uptime', value: '100%' },
    ],
    problem: 'The university’s flagship national hackathon had previously suffered from registration gateway bottlenecks, confusing track timelines, and high bounce rates on mobile devices.',
    approach: {
      summary: 'Redesigned the event identity and rebuilt the web portal from scratch with edge-rendered Cloudflare Pages, zero runtime layout shift, optimized SVG animations, and streamlined multi-step team onboarding.',
      architectureNotes: [
        'Edge static rendering via Cloudflare Pages global CDN network for sub-80ms global TTFB',
        'Optimized SVG asset delivery with inlined critical CSS to guarantee 99+ mobile Lighthouse rating',
        'Zero-dependency client-side team registration validator with instant duplicate check',
      ],
      designTokens: [
        'Canvas: Deep Obsidian (#0B0F19)',
        'Neon Highlight: Cyber Cyan (#06B6D4)',
        'Accent: Electric Violet (#8B5CF6)',
        'Display Type: Syne & JetBrains Mono',
      ],
    },
    craft: {
      summary: 'Dark mode cyber-editorial aesthetic, interactive prize pool reveal cards, live countdown ticker, and zero layout shift mobile experience.',
      desktopFeatures: [
        'Interactive 4-track prize showcase with dynamic hover tilt matrix',
        'Synchronized global hackathon countdown timer with timezone auto-detection',
        'FAQ accordion system with instant keyword filtering',
      ],
      mobileFeatures: [
        'Touch-optimized multi-step registration wizard with progress indicator',
        'Collapsible sponsor grid optimized for small screen density',
      ],
    },
    palette: {
      primary: '#0B0F19',
      accent: '#06B6D4',
      surface: '#111827',
    },
  },
  {
    id: 'p3',
    slug: 'explainable-neonatal-risk-predictor',
    title: 'Explainable Neonatal Risk Predictor',
    subtitle: 'Clinical microbiome biomarker risk dashboard with interactive SHAP visual explanations.',
    category: ['Full-Stack', 'AI'],
    featured: true,
    roles: {
      yashaswi: 'ML Pipeline & 16S rRNA Model Engineering',
      prajwal: 'UI/UX Clinical Visualization & Web App Architecture',
    },
    stack: ['Python', 'Flask', 'Scikit-learn', 'SHAP', 'Chart.js', 'Tailwind CSS'],
    outcome: 'Translated complex 16S rRNA model outputs into clinician-readable risk breakdowns in under 2 seconds.',
    metrics: [
      { label: 'Latency to Clinical Insight', value: '< 2s' },
      { label: 'AUC-ROC Model Score', value: '94.2%' },
      { label: 'Clinician Explainability', value: '100%' },
    ],
    problem: 'Machine learning diagnostics often operate as opaque "black boxes", leading pediatric clinicians to distrust algorithmic recommendations during critical neonatal intensive care unit (NICU) evaluations.',
    approach: {
      summary: 'Developed an end-to-end clinical decision support pipeline utilizing 16S rRNA gut microbiome biomarker sequence features, Scikit-learn predictive models, and real-time SHAP feature importance breakdowns mapped to human-readable clinical biomarkers.',
      architectureNotes: [
        'Scikit-learn ensemble pipeline trained on clinical microbiome sequence datasets',
        'SHAP TreeExplainer integration computing patient-level contribution values in real-time',
        'Flask REST microservice with strict schema enforcement for patient vitals & taxonomic counts',
      ],
      designTokens: [
        'Canvas: Clinical Pearl (#F8FAFC)',
        'Primary: Medical Slate (#334155)',
        'Positive Biomarker: Teal Green (#0D9488)',
        'Negative Risk: Coral Vermilion (#E11D48)',
      ],
    },
    craft: {
      summary: 'Calibrated medical dashboard color system compliant with hospital ambient lighting, interactive waterfall plots, and one-click PDF patient risk summary generation.',
      desktopFeatures: [
        'Interactive SHAP force plot and feature impact ranking table',
        'Patient risk classification gauge with confidence intervals',
        'Side-by-side comparative cohort analysis against healthy baseline controls',
      ],
      mobileFeatures: [
        'Tablet-friendly bedside view designed for rounding physicians',
        'High-contrast clinical alert badges for critical risk thresholds',
      ],
    },
    palette: {
      primary: '#334155',
      accent: '#0D9488',
      surface: '#F8FAFC',
    },
  },
  {
    id: 'p4',
    slug: 'contactmanager-cloud',
    title: 'ContactManager Cloud',
    subtitle: 'Containerized team directory and relationship manager with instant search and role-based access.',
    category: ['Full-Stack', 'Web App'],
    featured: true,
    roles: {
      yashaswi: 'Backend Architecture, MongoDB & Auth API',
      prajwal: 'UI/UX System Design & Docker Compose Infrastructure',
    },
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Docker Compose', 'Tailwind CSS'],
    outcome: 'Reduced contact lookup workflow time by 50% with sub-100ms filtered search.',
    metrics: [
      { label: 'Search Latency', value: '< 100ms' },
      { label: 'Workflow Acceleration', value: '50%' },
      { label: 'Containerized Uptime', value: '99.9%' },
    ],
    problem: 'Enterprise teams frequently struggle with fragmented customer directories, duplicate records, and sluggish search across large distributed contact databases.',
    approach: {
      summary: 'Architected a resilient microservice backend using Express and MongoDB with compound indexing, containerized via Docker Compose, and fronted by an ultra-responsive keyboard-first interface.',
      architectureNotes: [
        'MongoDB compound text indexes on name, organization, email, and metadata tags',
        'Containerized multi-container setup (Nginx reverse proxy, Node API, MongoDB replica)',
        'JWT authentication with role-based access control (Admin, Editor, Viewer)',
      ],
      designTokens: [
        'Canvas: Neutral Cream (#F9F9F7)',
        'Primary: Deep Sage (#4B5A50)',
        'Border: Subtle Khaki (#E2DDD3)',
        'Accent: Cobalt Blue (#2563EB)',
      ],
    },
    craft: {
      summary: 'Command-K quick search bar, inline tag editing, CSV bulk sync pipeline with automated deduplication, and zero-latency optimistic state updates.',
      desktopFeatures: [
        'Keyboard-driven Command-K search modal with instant live filtering',
        'Bulk CSV import/export engine with column-mapping preview',
        'Activity audit log tracking every contact update and team interaction',
      ],
      mobileFeatures: [
        'One-tap dial and direct mail actions with native mobile hooks',
        'Compact card layout with swipe gestures to archive or tag',
      ],
    },
    palette: {
      primary: '#4B5A50',
      accent: '#2563EB',
      surface: '#FFFFFF',
    },
  },
]

export const SERVICES: ServicePillar[] = [
  {
    id: 'fullstack',
    owner: 'Yashaswi PM (Pillar Lead)',
    title: 'Full-Stack Web Development & Scalable APIs',
    badge: 'Backend & Infrastructure',
    subtitle: 'Resilient web applications, performant backend architectures, and mission-critical APIs engineered for velocity and zero downtime.',
    startingQuote: {
      inr: '₹25,000',
      usd: '$1,500',
    },
    deliverables: [
      'Custom SaaS & Web Application Engineering (Next.js, Node.js, Python)',
      'High-throughput REST & GraphQL API Design & Documentation',
      'Database Modeling, Schema Migrations & Optimization (SQL, MongoDB, Prisma)',
      'AI/LLM System Integration (Gemini API, Ollama, Scikit-learn pipelines)',
      'Containerization, CI/CD & Cloud Deployment (Docker, Vercel, Cloudflare, Linux)',
      'Enterprise Authentication & Role-Based Access Control (Clerk, JWT)',
    ],
    contactScopeKey: 'Full-Stack Web App',
  },
  {
    id: 'design',
    owner: 'Prajwal T Raj (Pillar Lead)',
    title: 'UI/UX Architecture & High-Craft Product Design',
    badge: 'Design & Visual Strategy',
    subtitle: 'Tactile, high-converting digital interfaces, comprehensive Figma design systems, and rapid prototyping that elevates your brand from day one.',
    startingQuote: {
      inr: '₹25,000',
      usd: '$1,500',
    },
    deliverables: [
      'End-to-End Product Architecture & User Journey Mapping',
      'Production-Ready Figma Design Systems & Tokenized Component Libraries',
      'High-Fidelity Wireframes, Interactive Prototypes & Usability Testing',
      'Micro-interactions & Editorial Motion Design (Framer Motion, CSS)',
      'Responsive Web App Interface Design (WCAG AA Accessibility Compliant)',
      'Conversion Rate Optimization & Design Audits for Existing Products',
    ],
    contactScopeKey: 'UI/UX Design',
  },
]

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Frontend Engineering',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5 / CSS3', 'Framer Motion', 'State Management', 'Web Accessibility (WCAG)'],
  },
  {
    title: 'Backend & Databases',
    skills: ['Node.js', 'Express', 'Python', 'FastAPI', 'Flask', 'Prisma ORM', 'SQL / MySQL', 'MongoDB', 'REST APIs', 'GraphQL'],
  },
  {
    title: 'UI/UX & Design Craft',
    skills: ['UI/UX Architecture', 'Design Systems', 'Wireframing & Prototyping', 'Figma', 'Typography & Layout', 'Micro-interactions', 'Information Hierarchy'],
  },
  {
    title: 'AI, Cloud & DevOps',
    skills: ['Gemini API', 'Ollama', 'Scikit-learn', 'SHAP', 'Git & GitHub', 'Docker & Compose', 'Cloudflare Pages', 'Vercel', 'Clerk Auth', 'Linux'],
  },
]

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Product Architecture',
    timeline: 'Week 1',
    description: 'We align deeply on your core business goals, target user personas, and technical boundaries. We produce a crisp technical specification and architectural roadmap.',
    deliverables: ['Product Requirement Document (PRD)', 'Technical Architecture Blueprint', 'Core User Flow Diagrams'],
  },
  {
    step: '02',
    title: 'Design Systems & Wireframes',
    timeline: 'Week 1 – 2',
    description: 'Prajwal leads the visual strategy, crafting high-fidelity Figma wireframes, tokenized design systems, and clickable interactive prototypes for your rapid feedback.',
    deliverables: ['Clickable Figma Prototype', 'Design System & Typography Tokens', 'Desktop + Mobile Screen Mockups'],
  },
  {
    step: '03',
    title: 'Full-Stack Build & Animation',
    timeline: 'Week 2 – 4',
    description: 'Yashaswi and Prajwal collaborate directly in production code: building typed Next.js interfaces, hardened APIs, database schemas, and tactile Framer Motion physics.',
    deliverables: ['Staging Environment URL', 'Typed Codebase (TypeScript & Next.js)', 'Continuous Integration Pipeline'],
  },
  {
    step: '04',
    title: 'QA, Launch & 30-Day Support',
    timeline: 'Launch Week',
    description: 'Rigorous cross-device testing, Lighthouse speed optimization, WCAG contrast verification, production DNS rollout, plus 30 days of proactive warranty support.',
    deliverables: ['Production Vercel/Cloudflare Deployment', 'Lighthouse 95+ Audit Report', '30-Day Post-Launch Warranty'],
  },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote: 'Yashaswi and Prajwal delivered our national hackathon platform with zero downtime and a flawless mobile experience for 500+ attendees. Their blend of rigorous backend engineering and breathtaking UI craft is world-class.',
    author: 'Faculty & Tech Committee Lead',
    role: 'Lead Organizer',
    organization: 'Global Academy of Technology (CBC 2.0)',
    isPlaceholder: true,
  },
  {
    id: 't2',
    quote: 'The speed, intentionality, and design precision the studio brought to our AI product exceeded every expectation. They took our concept from whiteboard to live, high-converting product in record time.',
    author: 'Founding Engineer & Product Lead',
    role: 'Co-Founder',
    organization: 'Stealth AI Venture',
    isPlaceholder: true,
  },
]

export const SCOPE_OPTIONS = [
  'Full-Stack Web App',
  'UI/UX Design',
  'Design System',
  'AI Integration',
  'Website Redesign',
] as const

export const TIMELINE_OPTIONS = [
  '2 – 3 Weeks (Sprint)',
  '4 – 6 Weeks (Standard)',
  '2 – 3 Months (Comprehensive)',
  'Flexible / Ongoing',
] as const

export const BUDGET_OPTIONS = {
  INR: [
    '₹15k – ₹40k (Landing / Static)',
    '₹40k – ₹1.5L (Business / CMS)',
    '₹1.5L – ₹6L (Custom Brand / E-Com)',
    '₹6L+ (Custom SaaS / Enterprise)',
  ],
  USD: [
    '$1k – $3k (Landing / Static)',
    '$3k – $8k (Business / CMS)',
    '$8k – $20k (Custom Brand / E-Com)',
    '$20k+ (Custom SaaS / Enterprise)',
  ],
} as const

export const ADDON_OPTIONS = [
  {
    id: 'copywriting',
    label: 'Copywriting & Visual Assets',
    description: 'Custom microcopy, hero copy, and editorial icon sets.',
  },
  {
    id: 'hosting',
    label: 'Domain & Cloud Hosting Setup',
    description: 'Custom DNS, Cloudflare edge caching, and SSL certificates.',
  },
  {
    id: 'maintenance',
    label: 'Monthly Maintenance & Security Retainer',
    description: 'Ongoing updates, vulnerability monitoring, and minor tweaks.',
  },
] as const
