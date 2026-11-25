'use client'

import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const STEPS = [
  {
    num: '01',
    title: 'Discover',
    desc: 'We align on your goals, users, and constraints. We produce a crisp technical specification and project roadmap so everyone starts from the same page.',
  },
  {
    num: '02',
    title: 'Design',
    desc: 'Prajwal leads visual strategy — high-fidelity wireframes, tokenised design systems, and interactive prototypes ready for feedback.',
  },
  {
    num: '03',
    title: 'Build',
    desc: 'Yashaswi and Prajwal collaborate in code: typed Next.js interfaces, hardened APIs, database schemas, and smooth animations.',
  },
  {
    num: '04',
    title: 'Launch',
    desc: 'We handle production deployment, Lighthouse audits, accessibility verification, and DNS rollout so you go live with confidence.',
  },
  {
    num: '05',
    title: 'Support',
    desc: 'Thirty days of post-launch warranty support — monitoring, minor fixes, and guidance so your product stays healthy from day one.',
  },
]

export function ProcessSection() {
  const lineRef = useRef<HTMLDivElement>(null)
  const inView = useInView(lineRef, { once: true, margin: '-80px' })

  return (
    <section id="process" className="min-h-screen flex flex-col justify-center snap-start py-24 bg-ivory text-sage">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-vermilion font-semibold block mb-2">
            How we work
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-sage">
            Process
          </h2>
        </motion.div>

        {/* Desktop — horizontal timeline */}
        <div className="hidden lg:block" ref={lineRef}>
          {/* Connecting line */}
          <div className="relative mb-8 mx-8">
            <div className="absolute top-4 left-0 right-0 h-0.5 bg-ivory-400" />
            {/* Animated fill */}
            <motion.div
              className="absolute top-4 left-0 h-0.5 bg-vermilion origin-left"
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
              style={{ right: 0 }}
            />
          </div>

          <div className="grid grid-cols-5 gap-6">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col"
              >
                {/* Step dot */}
                <div className="flex justify-center mb-5">
                  <div className="w-8 h-8 rounded-full border-2 border-sage flex items-center justify-center bg-ivory z-10">
                    <span className="text-xs font-bold text-sage">{step.num}</span>
                  </div>
                </div>
                <h3 className="text-base font-bold text-sage mb-2 text-center">
                  {step.title}
                </h3>
                <p className="text-xs text-sage-700 leading-relaxed text-center">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile — vertical timeline */}
        <div className="lg:hidden relative pl-8">
          <div className="absolute left-3.5 top-0 bottom-0 w-0.5 bg-ivory-400" />
          <motion.div
            className="absolute left-3.5 top-0 w-0.5 bg-vermilion origin-top"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            style={{ bottom: 0 }}
          />

          <div className="space-y-10">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative"
              >
                {/* Dot */}
                <div className="absolute -left-8 top-0.5 w-7 h-7 rounded-full border-2 border-sage bg-ivory flex items-center justify-center">
                  <span className="text-[10px] font-bold text-sage">{step.num}</span>
                </div>
                <h3 className="text-lg font-bold text-sage mb-1">{step.title}</h3>
                <p className="text-sm text-sage-700 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
