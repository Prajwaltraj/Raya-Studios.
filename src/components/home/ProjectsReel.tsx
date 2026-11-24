'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight, Sparkles, Filter, Eye, ChevronRight } from 'lucide-react'
import { PROJECTS, Project } from '@/data/studio'
import { CaseStudyDrawer } from '@/components/work/CaseStudyDrawer'

type CategoryFilter = 'All' | 'Full-Stack' | 'UI/UX' | 'AI' | 'Web App'

export function ProjectsReel() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All')
  const [activeProject, setActiveProject] = useState<Project | null>(null)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  const categories: CategoryFilter[] = ['All', 'Full-Stack', 'UI/UX', 'AI', 'Web App']

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category.includes(selectedCategory as any))

  // For continuous infinite marquee reel, duplicate the items
  const marqueeItems = [...filteredProjects, ...filteredProjects, ...filteredProjects]

  const handleOpenProject = (project: Project) => {
    setActiveProject(project)
    setIsDrawerOpen(true)
  }

  return (
    <section id="reel" className="py-28 bg-sage-950 text-ivory relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/2 -left-40 w-96 h-96 bg-sage-700/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-vermilion/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 mb-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-sage-800">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-vermilion font-semibold block mb-2">
              02 • Selected Works & Case Studies
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ivory">
              Continuous 35mm Film-Strip Reel
            </h2>
            <p className="text-sm text-sage-400 font-light mt-2 max-w-xl">
              Engineered systems and tactile interfaces. Hover to pause the film-strip, click any frame to inspect the full case study drawer.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-sage-900 border border-sage-800">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-mono rounded-full transition-all ${
                  selectedCategory === cat
                    ? 'bg-ivory text-sage-950 font-bold shadow-sm'
                    : 'text-sage-400 hover:text-ivory hover:bg-sage-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Film Strip Frame Container with Top & Bottom Sprocket Holes */}
      <div className="film-marquee-container relative w-full overflow-hidden select-none py-2 border-y border-sage-800 bg-sage-900/40">
        {/* Top Sprocket Perforation Hole Line */}
        <div className="sprocket-holes-top border-b border-sage-800/80" />

        {/* Marquee Track */}
        <div className="py-6 overflow-hidden">
          <div className="film-marquee-track flex gap-8 w-max animate-marquee-slow">
            {marqueeItems.map((project, idx) => (
              <div
                key={`${project.id}-${idx}`}
                onClick={() => handleOpenProject(project)}
                className="group relative w-[340px] sm:w-[420px] shrink-0 bg-sage-900 rounded-lg border-2 border-sage-800 hover:border-vermilion transition-all duration-300 p-6 flex flex-col justify-between cursor-pointer shadow-film hover:-translate-y-1"
              >
                {/* 35mm Film Header metadata */}
                <div className="flex items-center justify-between text-[11px] font-mono text-sage-400 pb-3 border-b border-sage-800">
                  <span className="flex items-center gap-1.5 font-bold tracking-wider text-ivory-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-vermilion" />
                    REEL • {String((idx % 4) + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sage-500">{project.category.join(' / ')}</span>
                </div>

                {/* Main Card Body */}
                <div className="my-5">
                  <h3 className="font-serif text-2xl font-bold text-ivory group-hover:text-ivory-100 transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="text-xs text-sage-300 leading-relaxed line-clamp-2 mb-4">
                    {project.subtitle}
                  </p>

                  {/* Outcome Tag */}
                  <div className="p-3 rounded-md bg-sage-950 border border-sage-800/80 text-xs font-mono text-ivory-200">
                    <span className="text-[10px] uppercase text-vermilion font-bold block mb-0.5">
                      Verified Result
                    </span>
                    <span className="line-clamp-2 text-sage-200">
                      {project.outcome}
                    </span>
                  </div>
                </div>

                {/* Footer Tech stack & CTA */}
                <div className="pt-4 border-t border-sage-800/80 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1 max-w-[220px]">
                    {project.stack.slice(0, 3).map((item) => (
                      <span
                        key={item}
                        className="px-2 py-0.5 text-[10px] font-mono rounded bg-sage-800 text-sage-300"
                      >
                        {item}
                      </span>
                    ))}
                    {project.stack.length > 3 && (
                      <span className="text-[10px] font-mono text-sage-500 self-center">
                        +{project.stack.length - 3}
                      </span>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-mono font-medium text-vermilion group-hover:translate-x-1 transition-transform">
                    <span>Inspect</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Sprocket Perforation Hole Line */}
        <div className="sprocket-holes-bottom border-t border-sage-800/80" />
      </div>

      {/* Case Study Slide-Over Drawer */}
      <CaseStudyDrawer
        project={activeProject}
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </section>
  )
}
