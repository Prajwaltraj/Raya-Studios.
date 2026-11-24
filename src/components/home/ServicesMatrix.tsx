'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Code2, Palette, CheckCircle2, ArrowUpRight, Sparkles, Layers, Terminal } from 'lucide-react'
import { SERVICES, SKILL_CATEGORIES } from '@/data/studio'

export function ServicesMatrix({
  onSelectService,
}: {
  onSelectService?: (serviceKey: string) => void
}) {
  const [selectedTag, setSelectedTag] = useState<string | null>(null)

  const handleQuoteClick = (serviceKey: string) => {
    if (onSelectService) {
      onSelectService(serviceKey)
    }
    const contactSection = document.getElementById('contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="services" className="py-28 bg-ivory text-sage-900 border-b border-ivory-400/40 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Heading */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-vermilion font-semibold block mb-2">
            03 • Studio Capabilities & Services
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-sage-900 mb-4">
            Split Studio Matrix
          </h2>
          <p className="text-base text-sage-700 font-normal leading-relaxed">
            Direct access to both technical engineering leadership and interface design craft without account manager middle layers.
          </p>
        </div>

        {/* Pricing Strategy Banner */}
        <div className="mb-12 p-5 rounded-2xl bg-ivory-100 border border-ivory-400/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-vermilion/10 text-vermilion flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-sage-600 block">
                Transparent Studio Framing
              </span>
              <p className="text-sm font-serif font-bold text-sage-900">
                Starting at ₹25,000 / $1,500 — Tailored to project scope & architecture
              </p>
            </div>
          </div>
          <div className="text-xs font-mono text-sage-600 max-w-sm sm:text-right">
            Third-party APIs, domains, and ongoing maintenance retainers are quoted and billed transparently as separate line items.
          </div>
        </div>

        {/* Two-Column Editorial Service Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          {SERVICES.map((pillar) => (
            <div
              key={pillar.id}
              className="flex flex-col justify-between p-8 md:p-10 rounded-2xl bg-ivory-100 border border-ivory-400 shadow-sm hover:border-sage-400 hover:shadow-card transition-all"
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-sage-200 text-sage-800">
                    {pillar.badge}
                  </span>
                  <span className="text-xs font-mono text-sage-600">
                    {pillar.owner}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-sage-900 mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm text-sage-700 leading-relaxed mb-6 font-normal">
                  {pillar.subtitle}
                </p>

                {/* Deliverables List */}
                <div className="space-y-3 mb-8">
                  <span className="text-xs font-mono uppercase tracking-wider text-sage-500 block">
                    Core Scope Deliverables:
                  </span>
                  <ul className="space-y-2">
                    {pillar.deliverables.map((deliv, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-sage-800">
                        <CheckCircle2 className="w-4 h-4 text-vermilion shrink-0 mt-0.5" />
                        <span>{deliv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Box */}
              <div className="pt-6 border-t border-ivory-400 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-mono text-sage-500 block">
                    Tailored Engagements
                  </span>
                  <span className="text-sm font-bold text-sage-900">
                    Custom milestones & timeline
                  </span>
                </div>

                <button
                  onClick={() => handleQuoteClick(pillar.contactScopeKey)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-vermilion text-ivory text-xs font-medium hover:bg-vermilion-hover transition-all transform hover:-translate-y-0.5 active:translate-y-0 shadow-sm"
                >
                  <span>Get a Quote</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Grouped Interactive Skill Matrix */}
        <div className="p-8 md:p-10 rounded-2xl bg-sage-900 text-ivory border border-sage-800">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-mono uppercase tracking-widest text-vermilion font-semibold block mb-1">
              Technical & Creative Index
            </span>
            <h3 className="font-serif text-2xl font-bold text-ivory">
              Grouped Skill Systems
            </h3>
            <p className="text-xs text-sage-300 font-light mt-1">
              Click any skill badge to highlight related domain proficiencies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat.title} className="p-4 rounded-xl bg-sage-850/60 border border-sage-800">
                <h4 className="text-xs font-mono uppercase tracking-wider text-sage-400 mb-3 pb-2 border-b border-sage-800">
                  {cat.title}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((skill) => (
                    <button
                      key={skill}
                      onClick={() => setSelectedTag(selectedTag === skill ? null : skill)}
                      className={`px-2.5 py-1 text-xs font-mono rounded-md transition-all ${
                        selectedTag === skill
                          ? 'bg-vermilion text-ivory font-bold shadow-sm'
                          : 'bg-sage-800 text-sage-300 hover:text-ivory hover:bg-sage-750'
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
