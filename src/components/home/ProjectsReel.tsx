'use client'

import React, { useRef, useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import { X, ExternalLink, Code2, Layout, ChevronLeft, ChevronRight } from 'lucide-react'
import { GithubIcon } from '@/components/icons/SocialIcons'
import { TextAnimate } from '@/components/ui/TextAnimate'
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

const baseProjects: Project[] = projectsData as Project[]
// Fill 16 cylindrical ring slots cleanly from our GitHub projects
const SLOTS = 16
const ringProjects: Project[] = Array.from({ length: SLOTS }, (_, i) => baseProjects[i % baseProjects.length])

const CATEGORIES = ['All', 'Full-Stack', 'AI', 'UI/UX'] as const
type Category = (typeof CATEGORIES)[number]

// Ambient floating motes & petals inside the rounded sage stage
const PETALS = [
  { left: 6, top: 14, w: 9, dur: 26, delay: 0 },
  { left: 18, top: 8, w: 7, dur: 31, delay: -10 },
  { left: 32, top: 22, w: 8, dur: 28, delay: -18 },
  { left: 48, top: 12, w: 6, dur: 34, delay: -6 },
  { left: 64, top: 26, w: 9, dur: 25, delay: -14 },
  { left: 78, top: 10, w: 7, dur: 30, delay: -22 },
  { left: 90, top: 20, w: 8, dur: 27, delay: -4 },
  { left: 24, top: 44, w: 7, dur: 32, delay: -16 },
  { left: 72, top: 48, w: 8, dur: 29, delay: -9 },
]

const MOTES = [
  { left: 10, top: 64, size: 10, dur: 14, delay: -2 },
  { left: 25, top: 42, size: 7, dur: 18, delay: -9 },
  { left: 38, top: 72, size: 12, dur: 16, delay: -5 },
  { left: 54, top: 56, size: 8, dur: 20, delay: -12 },
  { left: 68, top: 36, size: 6, dur: 17, delay: -3 },
  { left: 82, top: 68, size: 11, dur: 15, delay: -10 },
  { left: 91, top: 48, size: 7, dur: 19, delay: -6 },
]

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
          className="absolute inset-0 bg-sage-950/75 backdrop-blur-sm"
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
          className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-ivory text-sage shadow-2xl z-10"
        >
          {/* Mobile drag handle */}
          <div className="sm:hidden flex justify-center pt-2.5 pb-1">
            <span className="w-10 h-1 rounded-full bg-sage-300" />
          </div>

          <div className="sticky top-0 bg-ivory/95 backdrop-blur-sm flex items-center justify-between p-5 border-b border-ivory-400">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-sage-500">
                {project.category}
              </span>
              <h3 className="text-xl font-bold text-sage leading-tight">
                {project.title}
              </h3>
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
                      loading="lazy"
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
                Role &amp; Scope
              </span>
              <p className="text-sm text-sage-800 font-medium">{project.role}</p>
            </div>

            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-sage-500 block mb-2">
                Tech &amp; Design Stack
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

            <div className="flex flex-col sm:flex-row gap-3 pt-3 border-t border-ivory-400">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-vermilion text-ivory font-bold text-sm sm:text-base hover:bg-vermilion-hover transition-colors shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion"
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
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-sage-800 text-ivory text-sm font-medium hover:bg-sage-900 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-500"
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
  const [filter, setFilter] = useState<Category>('All')
  const [hoveredSlot, setHoveredSlot] = useState<number | null>(null)
  const [cardTilt, setCardTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [ringScale, setRingScale] = useState(1)
  const shouldReduceMotion = useReducedMotion()

  const stageRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([])
  const targetRotRef = useRef(0)
  const currentRotRef = useRef(0)
  const dragStartXRef = useRef(0)
  const dragStartYRef = useRef(0)
  const dragStartRotRef = useRef(0)
  const draggedMovedRef = useRef(false)
  const isHorizontalDragRef = useRef(false)
  const pauseAutoSpinUntilRef = useRef(0)
  const hoveredRef = useRef<number | null>(null)
  const isDraggingRef = useRef(false)

  hoveredRef.current = hoveredSlot
  isDraggingRef.current = isDragging

  // Responsive ring scale (zoomed in so cards are bold, prominent, and legible)
  useEffect(() => {
    const updateScale = () => {
      const w = window.innerWidth
      if (w < 480) setRingScale(0.92)
      else if (w < 768) setRingScale(1.0)
      else if (w < 1200) setRingScale(1.08)
      else setRingScale(1.15)
    }
    updateScale()
    window.addEventListener('resize', updateScale)
    return () => window.removeEventListener('resize', updateScale)
  }, [])

  // Pause heavy 3D calculations when Reel is off-screen
  const [isInView, setIsInView] = useState(false)
  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting)
      },
      { rootMargin: '100px' }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  // 3D Cylindrical Ring animation loop (spring-eased rotation + auto-spin)
  useEffect(() => {
    if (!isInView) return
    let rafId: number
    let lastTime = performance.now()
    const RADIUS = 760
    const PERSPECTIVE = 780

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 16.67, 3)
      lastTime = now

      const isAutoSpinPaused = now < pauseAutoSpinUntilRef.current
      if (!shouldReduceMotion && !isDraggingRef.current && !active && !isAutoSpinPaused) {
        const speedFactor = hoveredRef.current !== null ? 0.18 : 0.6
        targetRotRef.current += 0.12 * speedFactor * dt
      }

      if (shouldReduceMotion) {
        currentRotRef.current = targetRotRef.current
      } else {
        // Spring-like smooth approach
        currentRotRef.current += (targetRotRef.current - currentRotRef.current) * Math.min(1, 0.12 * dt)
      }

      const rot = currentRotRef.current

      for (let i = 0; i < SLOTS; i++) {
        const el = cardRefs.current[i]
        if (!el) continue

        // Wrap angle to [-180, 180] with 0 facing the viewer in front center
        const angle = ((((360 * i) / SLOTS + rot) % 360) + 540) % 360 - 180
        const absAngle = Math.abs(angle)

        // Show only the front arc facing the viewer (visible ±72°)
        if (absAngle > 72) {
          el.style.opacity = '0'
          el.style.pointerEvents = 'none'
          el.style.display = 'none'
          continue
        }

        const rad = (angle * Math.PI) / 180
        const x = Math.sin(rad) * RADIUS
        const z = RADIUS * (Math.cos(rad) - 1)

        el.style.display = 'block'
        el.style.opacity = (1 - (absAngle / 80) * 0.35).toFixed(2)
        el.style.pointerEvents = 'auto'
        el.style.transform = `translate3d(${x.toFixed(1)}px, 0px, ${z.toFixed(1)}px) rotateY(${(-angle).toFixed(2)}deg)`
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [shouldReduceMotion, active, isInView])

  // Pointer drag handlers with vertical scroll disambiguation
  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return
    pauseAutoSpinUntilRef.current = performance.now() + 8000
    dragStartXRef.current = e.clientX
    dragStartYRef.current = e.clientY
    dragStartRotRef.current = targetRotRef.current
    draggedMovedRef.current = false
    isHorizontalDragRef.current = false
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    const dx = e.clientX - dragStartXRef.current
    const dy = e.clientY - dragStartYRef.current

    if (!isHorizontalDragRef.current) {
      if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
        isHorizontalDragRef.current = true
        setIsDragging(true)
        pauseAutoSpinUntilRef.current = performance.now() + 8000
      } else if (Math.abs(dy) > 10) {
        return
      }
    }

    if (!isHorizontalDragRef.current) return

    if (Math.abs(dx) > 5) draggedMovedRef.current = true
    targetRotRef.current = dragStartRotRef.current + dx * 0.22
  }

  const handlePointerUp = () => {
    setIsDragging(false)
    isHorizontalDragRef.current = false
    // Snap to nearest 22.5 deg slot so the card locks dead center
    targetRotRef.current = Math.round(targetRotRef.current / 22.5) * 22.5
    pauseAutoSpinUntilRef.current = performance.now() + 8000
    setTimeout(() => {
      draggedMovedRef.current = false
    }, 60)
  }

  // Horizontal trackpad / Shift+Wheel spin (leaves vertical page scroll intact)
  const handleWheel = useCallback((e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
      pauseAutoSpinUntilRef.current = performance.now() + 8000
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
      targetRotRef.current += Math.max(-180, Math.min(180, delta)) * 0.16
    }
  }, [])

  const spinBy = (deg: number) => {
    pauseAutoSpinUntilRef.current = performance.now() + 8000
    targetRotRef.current = Math.round((targetRotRef.current + deg) / 22.5) * 22.5
  }

  return (
    <section
      id="reel"
      data-header-theme="dark"
      ref={stageRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onWheel={handleWheel}
      className={`relative w-full min-h-screen flex flex-col justify-between overflow-hidden select-none pt-24 pb-28 ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      style={{
        background:
          'linear-gradient(to bottom, #232B26 0%, #323C36 22%, #4B5A50 52%, #2D3731 82%, #4B5A50 100%)',
        touchAction: 'pan-y',
      }}
      aria-label="3D Projects Ring"
    >
      {/* Top Row: Heading + Filter Pills + Spin Controls */}
      <div className="relative z-[5] w-full max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-vermilion font-semibold block mb-1.5">
            Selected work • Drag or spin
          </span>
          <TextAnimate
            as="h2"
            staggerDelay={0.07}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ivory"
          >
            Projects Ring
          </TextAnimate>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Role/World Filter Pills */}
          <div
            className="flex items-center gap-1 p-1 rounded-full bg-sage-950/50 backdrop-blur-sm border border-ivory/15 overflow-x-auto max-w-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="group"
            aria-label="Filter projects by category"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 text-xs font-mono rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion ${
                  filter === cat
                    ? 'bg-ivory text-sage font-bold shadow-sm'
                    : 'text-ivory/75 hover:text-ivory'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Manual Spin Arrows */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => spinBy(-22.5)}
              className="p-2 rounded-full border border-ivory/25 text-ivory hover:border-vermilion hover:text-vermilion transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion"
              aria-label="Spin ring left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => spinBy(22.5)}
              className="p-2 rounded-full border border-ivory/25 text-ivory hover:border-vermilion hover:text-vermilion transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion"
              aria-label="Spin ring right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Ambient Light Motes & Petals (desktop only to preserve mobile 60fps) */}
      {!shouldReduceMotion && (
        <div className="hidden sm:block absolute inset-0 pointer-events-none overflow-hidden z-[1]">
          {MOTES.map((m, idx) => (
            <span
              key={idx}
              className="absolute rounded-full"
              style={{
                left: `${m.left}%`,
                top: `${m.top}%`,
                width: m.size,
                height: m.size,
                background:
                  'radial-gradient(circle, rgba(241,238,227,0.85) 0%, rgba(241,238,227,0.2) 50%, transparent 75%)',
                animation: `ring-mote-float ${m.dur}s ease-in-out ${m.delay}s infinite`,
              }}
            />
          ))}
          {PETALS.map((p, idx) => (
            <span
              key={idx}
              className="absolute"
              style={{
                left: `${p.left}%`,
                top: `${p.top}%`,
                width: p.w,
                height: p.w * 0.62,
                borderRadius: '80% 0',
                backgroundColor: idx % 2 === 0 ? 'rgba(241,238,227,0.65)' : 'rgba(242,11,11,0.35)',
                animation: `ring-petal-drift ${p.dur}s linear ${p.delay}s infinite`,
              }}
            />
          ))}
        </div>
      )}

      {/* Soft Ivory Mist & Seamless Dissolve into Services (#F1EEE3) */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-44 pointer-events-none z-[3]"
        style={{
          background:
            'linear-gradient(to bottom, transparent 0%, rgba(241, 238, 227, 0.18) 38%, rgba(241, 238, 227, 0.65) 72%, #F1EEE3 100%)',
        }}
      />

      {/* Full-Screen 3D Cylindrical Ring Perspective Lens */}
      <div
        className="relative flex-1 w-full z-[2] flex items-center justify-center min-h-[380px] overflow-hidden"
        style={{
          perspective: `${900 * ringScale}px`,
          perspectiveOrigin: '50% 50%',
        }}
      >
        <div
          className="relative w-0 h-0"
          style={{
            transformStyle: 'preserve-3d',
            transform: `scale(${ringScale})`,
          }}
        >
          {ringProjects.map((project, slotIdx) => {
            const isHovered = hoveredSlot === slotIdx
            const matchesFilter =
              filter === 'All' ||
              project.category.toLowerCase().includes(filter.toLowerCase())
            const isDimmed = filter !== 'All' && !matchesFilter
            const isDesign =
              project.category.toLowerCase().includes('ui/ux') ||
              project.category.toLowerCase().includes('design')
            const numLabel = `No. ${String((slotIdx % baseProjects.length) + 1).padStart(2, '0')}`

            return (
              <button
                key={`${project.slug}-${slotIdx}`}
                ref={(el) => {
                  cardRefs.current[slotIdx] = el
                }}
                type="button"
                onClick={() => {
                  if (!draggedMovedRef.current) setActive(project)
                }}
                onMouseEnter={() => setHoveredSlot(slotIdx)}
                onMouseLeave={() => {
                  setHoveredSlot(null)
                  setCardTilt({ rx: 0, ry: 0 })
                }}
                onMouseMove={(e) => {
                  if (shouldReduceMotion) return
                  const rect = e.currentTarget.getBoundingClientRect()
                  const nx = (e.clientX - rect.left) / rect.width - 0.5
                  const ny = (e.clientY - rect.top) / rect.height - 0.5
                  setCardTilt({ rx: -14 * ny, ry: 18 * nx })
                }}
                aria-label={`Open project: ${project.title}`}
                className="group absolute -top-[95px] -left-[150px] w-[300px] h-[190px] sm:-left-[165px] sm:w-[330px] sm:h-[190px] text-left focus-visible:outline-none"
                style={{
                  transformStyle: 'preserve-3d',
                  backfaceVisibility: 'hidden',
                }}
              >
                {/* 3D Hover Tilt Wrapper */}
                <div
                  className="relative w-full h-full transition-transform duration-300 ease-out"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform:
                      isHovered && !shouldReduceMotion
                        ? `rotateX(${cardTilt.rx}deg) rotateY(${cardTilt.ry}deg) translateZ(42px)`
                        : 'rotateX(0deg) rotateY(0deg) translateZ(0px)',
                  }}
                >
                  {/* Animated Vermilion Frame Border */}
                  <div
                    className="absolute -inset-[8px] rounded-[22px] border-[3px] border-vermilion pointer-events-none transition-[clip-path] duration-500 ease-out"
                    style={{
                      clipPath: isHovered
                        ? 'inset(0 0% 0 0 round 22px)'
                        : 'inset(0 100% 0 0 round 22px)',
                      boxShadow: isHovered
                        ? '0 30px 60px -20px rgba(242, 11, 11, 0.45)'
                        : 'none',
                    }}
                  />

                  {/* Card Face with Reflection */}
                  <div
                    className="relative w-full h-full rounded-2xl overflow-hidden bg-sage-900 border border-ivory/15 shadow-film"
                    style={{
                      WebkitBoxReflect:
                        'below 10px linear-gradient(transparent 55%, rgba(241, 238, 227, 0.22))',
                    }}
                  >
                    {project.images.length > 0 ? (
                      <Image
                        src={project.images[0]}
                        alt={project.title}
                        fill
                        className="object-cover"
                        sizes="320px"
                      />
                    ) : (
                      <div className="absolute inset-0 flex flex-col justify-between p-4 bg-gradient-to-br from-sage-800 via-sage-900 to-sage-950">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-vermilion" />
                            <span className="w-2 h-2 rounded-full bg-ivory/25" />
                            <span className="w-2 h-2 rounded-full bg-ivory/25" />
                          </div>
                          <div className="flex items-center gap-1.5">
                            {project.liveUrl && (
                              <span className="px-2 py-0.5 text-[9px] font-mono uppercase tracking-wider rounded-full bg-vermilion text-ivory font-bold">
                                Live
                              </span>
                            )}
                            <span className="px-2 py-0.5 text-[9px] font-mono rounded bg-sage-700/80 text-ivory/80 flex items-center gap-1">
                              {isDesign ? (
                                <Layout className="w-2.5 h-2.5" />
                              ) : (
                                <Code2 className="w-2.5 h-2.5" />
                              )}
                              {project.category}
                            </span>
                          </div>
                        </div>

                        <div className="my-auto">
                          <h3 className="text-lg font-bold text-ivory leading-tight mb-1">
                            {project.title}
                          </h3>
                          <p className="text-[11px] text-ivory/65 line-clamp-2 leading-snug">
                            {project.description}
                          </p>
                        </div>

                        <div className="flex items-center gap-1 pt-2 border-t border-ivory/10">
                          {project.stack.slice(0, 3).map((s) => (
                            <span
                              key={s}
                              className="px-1.5 py-0.5 text-[9px] font-mono rounded bg-sage-800 text-ivory/80 border border-ivory/10"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Category-Filter Dimming Overlay */}
                    <div
                      className="absolute inset-0 bg-sage-950 transition-opacity duration-300 pointer-events-none"
                      style={{ opacity: isDimmed ? 0.65 : 0 }}
                    />

                    {/* Chip: No. 01 … */}
                    <div
                      className={`absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sage-950/70 backdrop-blur-sm text-ivory font-mono text-[11px] transition-opacity duration-200 ${
                        isHovered ? 'opacity-0' : 'opacity-100'
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-vermilion" />
                      <span>{numLabel}</span>
                    </div>

                    {/* Hover Label Bar */}
                    <div
                      className="absolute left-3 right-3 bottom-3 px-3.5 py-2.5 rounded-xl bg-ivory text-sage flex items-center justify-between gap-2 transition-[clip-path] duration-500 ease-out"
                      style={{
                        clipPath: isHovered
                          ? 'inset(0 0% 0 0 round 12px)'
                          : 'inset(0 100% 0 0 round 12px)',
                      }}
                    >
                      <div className="min-w-0">
                        <span className="block text-[10px] font-mono uppercase tracking-widest text-sage-600 truncate">
                          {project.category}
                        </span>
                        <span className="block text-sm font-bold text-sage truncate">
                          {project.title}
                        </span>
                      </div>
                      <span className="text-base font-bold text-vermilion shrink-0">
                        ↗
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Bottom hint bar */}
      <div className="relative z-[5] w-full max-w-7xl mx-auto px-6 md:px-10 flex justify-end pointer-events-none">
        <span className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sage-950/60 backdrop-blur-sm border border-ivory/15 text-[11px] font-mono text-ivory/75">
          Drag, Shift+Scroll, or click any frame
        </span>
      </div>

      {active && <DetailPanel project={active} onClose={() => setActive(null)} />}
    </section>
  )
}
