'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, ArrowUpRight, Code2, Palette } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

const PROOF_STATS = [
  { value: '10+', label: 'Shipped Projects' },
  { value: '2', label: 'Founders, Zero Middlemen' },
  { value: '24h', label: 'Proposal Turnaround' },
  { value: 'Live', label: 'Production Deployments' },
]

const SERVICES = [
  {
    id: 'fullstack',
    icon: Code2,
    heading: 'Full-stack development',
    headingStyle: 'text-sage',
    items: [
      'Web applications — fast, responsive, and production-ready',
      'REST APIs and backend services',
      'Databases — design, migrations, and optimisation',
      'Deployment, CI/CD, and performance tuning',
    ],
    contactKey: 'Full-Stack Web App',
  },
  {
    id: 'design',
    icon: Palette,
    heading: 'UI/UX design',
    headingStyle: 'text-sage border-b-2 border-vermilion pb-0.5 inline-block',
    items: [
      'User research and journey mapping',
      'Wireframes and interactive prototypes',
      'Design systems and component libraries',
      'Usability reviews and accessibility audits',
    ],
    contactKey: 'UI/UX Design',
  },
]

const SKILL_GROUPS = [
  {
    title: 'Frontend Engineering',
    skills: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'HTML5 / CSS3'],
  },
  {
    title: 'Backend & Databases',
    skills: ['Python', 'FastAPI', 'Node.js', 'REST APIs', 'Prisma ORM', 'PostgreSQL / SQLite'],
  },
  {
    title: 'UI/UX & Design Systems',
    skills: ['Figma', 'Wireframing', 'Prototyping', 'Design Tokens', 'WCAG AA', 'User Flows'],
  },
  {
    title: 'AI / ML & Deployment',
    skills: ['RAG Pipelines', 'Scikit-learn', 'NLTK', 'Streamlit', 'Vercel', 'Docker'],
  },
]

export function ServicesMatrix({ onSelectService }: { onSelectService?: (key: string) => void }) {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null)

  const scrollToContact = (key: string) => {
    if (onSelectService) onSelectService(key)
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="services" className="min-h-screen flex flex-col justify-center snap-start py-24 bg-ivory text-sage">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Studio Proof Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20 p-6 rounded-2xl bg-sage text-ivory">
          {PROOF_STATS.map((stat) => (
            <div key={stat.label} className="text-center md:text-left px-2">
              <span className="block text-2xl sm:text-3xl font-bold text-ivory tracking-tight">
                {stat.value}
              </span>
              <span className="text-xs font-mono text-ivory/70">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="mb-16"
        >
          <motion.span variants={fadeUp} className="text-xs font-mono uppercase tracking-widest text-vermilion font-semibold block mb-2">
            What we do
          </motion.span>
          <motion.h2 variants={fadeUp} className="text-4xl sm:text-5xl font-bold tracking-tight text-sage">
            Services &amp; Stack
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
          {SERVICES.map((svc, i) => {
            const Icon = svc.icon
            return (
              <motion.div
                key={svc.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1 } },
                }}
                className="flex flex-col justify-between p-8 rounded-2xl bg-ivory-100 border border-ivory-400 hover:border-sage-400 transition-colors"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-sage/10 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-sage" />
                  </div>
                  <h3 className={`text-2xl font-bold mb-5 ${svc.headingStyle}`}>
                    {svc.heading}
                  </h3>
                  <ul className="space-y-3 mb-8">
                    {svc.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-sage-800">
                        <CheckCircle2 className="w-4 h-4 text-vermilion shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-6 border-t border-ivory-400">
                  <button
                    onClick={() => scrollToContact(svc.contactKey)}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-vermilion text-ivory font-bold text-lg hover:bg-vermilion-hover transition-all transform hover:-translate-y-0.5 shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion"
                  >
                    <span>Get a quote</span>
                    <ArrowUpRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Technical & Design Stack Matrix */}
        <div className="p-8 rounded-2xl bg-sage text-ivory">
          <div className="mb-6">
            <span className="text-xs font-mono uppercase tracking-widest text-ivory/60 block mb-1">
              Capabilities Index
            </span>
            <h3 className="text-2xl font-bold text-ivory">
              Engineering &amp; Design Toolkit
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SKILL_GROUPS.map((group) => (
              <div key={group.title} className="p-4 rounded-xl bg-sage-800/60 border border-ivory/10">
                <h4 className="text-xs font-mono uppercase tracking-wider text-ivory/60 mb-3 pb-2 border-b border-ivory/10">
                  {group.title}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => setSelectedSkill(selectedSkill === skill ? null : skill)}
                      className={`px-2.5 py-1 text-xs font-mono rounded-md transition-colors ${
                        selectedSkill === skill
                          ? 'bg-vermilion text-ivory font-bold'
                          : 'bg-sage-700/70 text-ivory/80 hover:text-ivory'
                      }`}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
