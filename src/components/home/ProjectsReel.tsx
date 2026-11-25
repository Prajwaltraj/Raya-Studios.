'use client'

import React, { useRef, useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { X, ExternalLink, Code2, Layout } from 'lucide-react'
import { GithubIcon } from '@/components/icons/SocialIcons'
import projectsData from '@/data/projects.json'

export interface Project {
  slug: string
  title: string
  category: string
  role: string
  description: string
  stack: string[]
  liveUrl?: string
  repoUrl?: string
  images: string[]
  featured: boolean
}

const projects: Project[] = projectsData as Project[]
const CATEGORIES = ['All', 'Full-Stack', 'AI', 'UI/UX'] as const
type Category = (typeof CATEGORIES)[number]

function ProjectCard({
  project,
  index,
  total,
  onClick,
}: {
  project: Project
  index: number
  total: number
  onClick: () => void
}) {
  const hasImage = project.images && project.images.length > 0
  const half = Math.max(1, total / 2)
  const caption = `${String((index % half) + 1).padStart(2, '0')} / ${String(half).padStart(2, '0')}`
  const isDesign = project.category.toLowerCase().includes('ui/ux') || project.category.toLowerCase().includes('design')

  return (
    <button
      className="group relative shrink-0 w-[300px] sm:w-[380px] rounded-lg overflow-hidden border-2 border-sage-700 hover:border-vermilion focus-visible:border-vermilion focus-visible:outline-none transition-colors duration-200 cursor-pointer bg-sage-900 text-left"
      style={{ aspectRatio: '16/9' }}
      onClick={onClick}
      aria-label={`Open project: ${project.title}`}
    >
      {hasImage ? (
        <Image
          src={project.images[0]}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="380px"
        />
      ) : (
        /* Stylized wireframe / terminal cover so every frame looks intentional */
        <div className="absolute inset-0 flex flex-col justify-between p-4 bg-gradient-to-br from-sage-800 via-sage-900 to-sage-950">
          {/* Top bar: window dots + live/category pill */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-vermilion/80" />
              <span className="w-2 h-2 rounded-full bg-ivory/30" />
              <span className="w-2 h-2 rounded-full bg-ivory/30" />
            </div>
            <div className="flex items-center gap-1.5">
              {project.liveUrl && (
                <span className="px-2 py-0.5 text-[9px] font-mono uppercase tracking-wider rounded-full bg-vermilion text-ivory font-bold">
                  Live
                </span>
              )}
              <span className="px-2 py-0.5 text-[9px] font-mono rounded bg-sage-700/70 text-ivory/70 flex items-center gap-1">
                {isDesign ? <Layout className="w-2.5 h-2.5" /> : <Code2 className="w-2.5 h-2.5" />}
                {project.category}
              </span>
            </div>
          </div>

          {/* Center preview: title + subtle wireframe lines */}
          <div className="my-auto">
            <h3 className="text-lg sm:text-xl font-bold text-ivory leading-tight mb-1 group-hover:text-ivory-100">
              {project.title}
            </h3>
            <p className="text-[11px] text-ivory/60 line-clamp-2 leading-snug">
              {project.description}
            </p>
          </div>

          {/* Bottom: stack tags + caption */}
          <div className="flex items-center justify-between gap-2 pt-2 border-t border-ivory/10">
            <div className="flex flex-wrap gap-1">
              {project.stack.slice(0, 3).map((s) => (
                <span
                  key={s}
                  className="px-1.5 py-0.5 text-[9px] font-mono rounded bg-sage-800 text-ivory/80 border border-ivory/10"
                >
                  {s}
                </span>
              ))}
            </div>
            <span className="text-[10px] font-mono text-ivory/40 tracking-widest shrink-0">
              {caption}
            </span>
          </div>
        </div>
      )}

      {/* Hover overlay for image cards */}
      {hasImage && (
        <div className="absolute inset-0 bg-gradient-to-t from-sage-950/90 via-sage-950/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-4">
          <span className="text-[10px] font-mono uppercase tracking-widest text-ivory/60 mb-1">
            {caption}
          </span>
          <span className="text-sm font-bold text-ivory leading-tight">
            {project.title}
          </span>
          <span className="text-[10px] font-mono text-ivory/70 mt-0.5">
            {project.category}
          </span>
        </div>
      )}
    </button>
  )
}

function DetailPanel({
  project,
  onClose,
}: {
  project: Project
  onClose: () => void
}) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const prev = document.activeElement as HTMLElement
    closeRef.current?.focus()
    return () => prev?.focus()
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last?.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first?.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-sage-950/70 backdrop-blur-sm"
          onClick={onClose}
          aria-hidden
        />

        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal
          aria-label={`Project details: ${project.title}`}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ type: 'spring', damping: 26, stiffness: 280 }}
          className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-ivory text-sage shadow-2xl z-10"
        >
          <div className="sticky top-0 bg-ivory/95 backdrop-blur-sm flex items-center justify-between p-5 border-b border-ivory-400">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-sage-500">
                {project.category}
              </span>
              <h2 className="text-xl font-bold text-sage leading-tight">
                {project.title}
              </h2>
            </div>
            <button
              ref={closeRef}
              onClick={onClose}
              className="p-2 rounded-lg text-sage-700 hover:text-sage hover:bg-ivory-200 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion"
              aria-label="Close project detail"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 space-y-6">
            {project.images.length > 0 && (
              <div className="space-y-3">
                {project.images.map((img, i) => (
                  <div
                    key={i}
                    className="relative w-full rounded-xl overflow-hidden border border-ivory-400"
                    style={{ aspectRatio: '16/9' }}
                  >
                    <Image
                      src={img}
                      alt={`${project.title} screenshot ${i + 1}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 672px) 100vw, 672px"
                    />
                  </div>
                ))}
              </div>
            )}

            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-sage-500 block mb-1">
                Overview
              </span>
              <p className="text-sm text-sage-800 leading-relaxed">
                {project.description}
              </p>
            </div>

            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-sage-500 block mb-1">
                Role & Scope
              </span>
              <p className="text-sm text-sage-800 font-medium">{project.role}</p>
            </div>

            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-sage-500 block mb-2">
                Tech & Design Stack
              </span>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((s) => (
                  <span
                    key={s}
                    className="px-2.5 py-1 text-xs font-mono rounded bg-sage-200 text-sage-800"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2 border-t border-ivory-400">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-vermilion text-ivory font-bold text-lg hover:bg-vermilion-hover transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-sage-800 text-ivory text-sm font-medium hover:bg-sage-900 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-500"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>View on GitHub</span>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}

export function ProjectsReel() {
  const [active, setActive] = useState<Project | null>(null)
  const [paused, setPaused] = useState(false)
  const [filter, setFilter] = useState<Category>('All')

  const filtered =
    filter === 'All'
      ? projects
      : projects.filter((p) => p.category.toLowerCase().includes(filter.toLowerCase()))

  const reel = [...filtered, ...filtered]

  const handleKeyFocus = useCallback(() => setPaused(true), [])
  const handleBlur = useCallback(() => setPaused(false), [])

  return (
    <section
      id="reel"
      className="relative overflow-hidden bg-sage pt-10"
      aria-label="Projects film reel"
    >
      {/* Header + category filters */}
      <div className="max-w-6xl mx-auto px-6 md:px-10 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-ivory/60 block mb-1">
            Selected work
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ivory">
            Projects Reel
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5 p-1 rounded-full bg-sage-800 border border-ivory/10" role="group" aria-label="Filter projects by role">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3.5 py-1.5 text-xs font-mono rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion ${
                filter === cat
                  ? 'bg-ivory text-sage font-bold'
                  : 'text-ivory/70 hover:text-ivory'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Sprocket holes — top */}
      <div className="sprocket-holes-top" role="presentation" />

      {/* Reel track */}
      <div
        className="film-marquee-container py-4"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={handleKeyFocus}
        onBlur={handleBlur}
      >
        <div
          className="film-marquee-track flex gap-6 w-max"
          style={{
            animationPlayState: paused ? 'paused' : 'running',
          }}
        >
          {reel.map((project, idx) => (
            <ProjectCard
              key={`${project.slug}-${idx}`}
              project={project}
              index={idx}
              total={reel.length}
              onClick={() => setActive(project)}
            />
          ))}
        </div>
      </div>

      {/* Sprocket holes — bottom */}
      <div className="sprocket-holes-bottom" role="presentation" />

      {active && (
        <DetailPanel project={active} onClose={() => setActive(null)} />
      )}
    </section>
  )
}
