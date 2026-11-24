'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, ArrowRight, Quote, Sparkles } from 'lucide-react'
import { PROCESS_STEPS, TESTIMONIALS } from '@/data/studio'

export function ProcessSection() {
  return (
    <section id="process" className="py-28 bg-ivory text-sage-900 border-b border-ivory-400/40 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Heading */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-vermilion font-semibold block mb-2">
            04 • Studio Workflow & Process
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-sage-900 mb-4">
            Transparent 4-Step Execution
          </h2>
          <p className="text-base text-sage-700 font-normal leading-relaxed">
            Every engagement follows a structured, milestone-driven sprint cycle designed to eliminate surprises and maintain continuous momentum.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={step.step}
              className="flex flex-col justify-between p-6 rounded-2xl bg-ivory-100 border border-ivory-400/80 shadow-sm hover:border-sage-400 transition-all group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-serif text-3xl font-bold text-sage-400 group-hover:text-vermilion transition-colors">
                    {step.step}
                  </span>
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-sage-200 text-sage-800">
                    {step.timeline}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-bold text-sage-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-sage-700 leading-relaxed font-normal mb-6">
                  {step.description}
                </p>
              </div>

              {/* Deliverables List */}
              <div className="pt-4 border-t border-ivory-400/60">
                <span className="text-[10px] font-mono uppercase tracking-wider text-sage-500 block mb-2">
                  Sprint Deliverables:
                </span>
                <ul className="space-y-1.5 text-xs text-sage-800">
                  {step.deliverables.map((item, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-vermilion shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials Editorial Section */}
        <div>
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-mono uppercase tracking-widest text-vermilion font-semibold block mb-1">
              Endorsements & Collaborative Outcomes
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-sage-900">
              Trusted by Technical Teams
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="relative p-8 rounded-2xl bg-sage-900 text-ivory border border-sage-800 flex flex-col justify-between shadow-card"
              >
                <div>
                  <Quote className="w-8 h-8 text-vermilion/40 mb-4" />
                  <p className="font-serif text-lg text-ivory-100 italic leading-relaxed mb-6">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-sage-800 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-ivory">{t.author}</h4>
                    <p className="text-xs font-mono text-sage-400">
                      {t.role} • {t.organization}
                    </p>
                  </div>

                  {t.isPlaceholder && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sage-800 text-sage-400 border border-sage-700">
                      Client Review
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
