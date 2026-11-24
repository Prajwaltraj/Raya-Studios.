'use client'

import React, { useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, ArrowUpRight, CheckCircle2, Layers, Cpu, Sparkles, Layout } from 'lucide-react'
import { GithubIcon } from '@/components/icons/SocialIcons'
import { Project } from '@/data/studio'

interface CaseStudyDrawerProps {
  project: Project | null
  isOpen: boolean
  onClose: () => void
}

export function CaseStudyDrawer({ project, isOpen, onClose }: CaseStudyDrawerProps) {
  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  if (!project) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-sage-950/70 backdrop-blur-sm"
          />

          {/* Slide-over Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="relative w-full max-w-2xl h-full bg-ivory text-sage-900 border-l border-sage-300 shadow-2xl flex flex-col z-10 overflow-hidden"
          >
            {/* Top Bar */}
            <div className="p-6 border-b border-ivory-400 flex items-center justify-between bg-ivory-100">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-sage-200 text-sage-800 uppercase tracking-wider font-semibold">
                  Case Study
                </span>
                <span className="text-xs font-mono text-sage-600">
                  {project.category.join(' • ')}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href={`/work/${project.slug}`}
                  className="text-xs font-mono text-sage-700 hover:text-vermilion flex items-center gap-1 px-3 py-1.5 rounded-md hover:bg-ivory transition-colors"
                >
                  <span>Standalone URL</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-sage-700 hover:text-sage-950 hover:bg-ivory transition-colors"
                  aria-label="Close case study drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8">
              {/* Header Title & Subtitle */}
              <div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-sage-900 tracking-tight mb-2">
                  {project.title}
                </h2>
                <p className="text-base text-sage-700 font-normal leading-relaxed">
                  {project.subtitle}
                </p>
              </div>

              {/* Verified Outcome Banner */}
              <div className="p-4 rounded-xl bg-sage-900 text-ivory border border-sage-800 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-mono text-vermilion mb-1 font-semibold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-vermilion" />
                  <span>The Verified Outcome</span>
                </div>
                <p className="text-sm font-serif italic text-ivory-100 leading-snug">
                  &ldquo;{project.outcome}&rdquo;
                </p>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-3 gap-3 mt-4 pt-3 border-t border-sage-800">
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <span className="block font-mono text-xl md:text-2xl font-bold text-ivory">
                        {metric.value}
                      </span>
                      <span className="block text-[11px] font-mono text-sage-400">
                        {metric.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Founder Roles Breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-ivory-100 border border-ivory-400">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-sage-500 block">
                    Yashaswi PM (Engineering)
                  </span>
                  <p className="text-xs font-medium text-sage-800 mt-0.5">
                    {project.roles.yashaswi}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-sage-500 block">
                    Prajwal T Raj (UI/UX & Product)
                  </span>
                  <p className="text-xs font-medium text-sage-800 mt-0.5">
                    {project.roles.prajwal}
                  </p>
                </div>
              </div>

              {/* 1. The Problem */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-4 bg-vermilion rounded-full" />
                  <h3 className="font-serif text-xl font-bold text-sage-900">
                    The Problem
                  </h3>
                </div>
                <p className="text-sm text-sage-800 leading-relaxed">
                  {project.problem}
                </p>
              </div>

              {/* 2. The Approach */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-4 bg-vermilion rounded-full" />
                  <h3 className="font-serif text-xl font-bold text-sage-900">
                    The Approach & System Architecture
                  </h3>
                </div>
                <p className="text-sm text-sage-800 leading-relaxed">
                  {project.approach.summary}
                </p>

                <div className="space-y-2 mt-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-sage-600 block">
                    Architectural Decisions:
                  </span>
                  {project.approach.architectureNotes.map((note, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-sage-700">
                      <Cpu className="w-3.5 h-3.5 text-sage-500 shrink-0 mt-0.5" />
                      <span>{note}</span>
                    </div>
                  ))}
                </div>

                {/* Design Tokens preview */}
                <div className="p-3.5 rounded-lg bg-ivory-100 border border-ivory-400 text-xs font-mono text-sage-700 space-y-1">
                  <span className="font-bold text-sage-900 block text-[11px] uppercase tracking-wider">
                    Design Tokens & Visual Systems:
                  </span>
                  {project.approach.designTokens.map((token, idx) => (
                    <p key={idx} className="text-sage-600">• {token}</p>
                  ))}
                </div>
              </div>

              {/* 3. The Craft */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-4 bg-vermilion rounded-full" />
                  <h3 className="font-serif text-xl font-bold text-sage-900">
                    The Craft & Interface Experience
                  </h3>
                </div>
                <p className="text-sm text-sage-800 leading-relaxed">
                  {project.craft.summary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
                  <div className="p-3.5 rounded-lg bg-ivory-100 border border-ivory-400">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-sage-900 mb-2">
                      <Layout className="w-3.5 h-3.5 text-sage-600" />
                      <span>Desktop Experience</span>
                    </div>
                    <ul className="text-xs text-sage-700 space-y-1.5 list-disc list-inside">
                      {project.craft.desktopFeatures.map((feat, i) => (
                        <li key={i}>{feat}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3.5 rounded-lg bg-ivory-100 border border-ivory-400">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-sage-900 mb-2">
                      <Layers className="w-3.5 h-3.5 text-sage-600" />
                      <span>Mobile Optimization</span>
                    </div>
                    <ul className="text-xs text-sage-700 space-y-1.5 list-disc list-inside">
                      {project.craft.mobileFeatures.map((feat, i) => (
                        <li key={i}>{feat}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Technology Stack Tags */}
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-sage-600 block mb-2">
                  Engineering & Design Stack
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 text-xs font-mono rounded bg-sage-200 text-sage-800"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions & Links */}
              <div className="pt-6 border-t border-ivory-400 flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-vermilion text-ivory text-xs font-medium hover:bg-vermilion-hover transition-colors shadow-sm"
                  >
                    <span>Launch Live Site</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-sage-800 text-ivory text-xs font-medium hover:bg-sage-900 transition-colors"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>View Repository</span>
                  </a>
                )}
                <Link
                  href={`/work/${project.slug}`}
                  className="inline-flex items-center gap-1 px-4 py-2.5 rounded-full border border-sage-400 text-sage-800 text-xs font-medium hover:bg-ivory-100 transition-colors ml-auto"
                >
                  <span>Full Article</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
