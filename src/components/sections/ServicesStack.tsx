'use client'

import React, { useState, useRef, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Check, RotateCcw } from 'lucide-react'
import { SERVICES, TECH_STACK, ServiceItem } from '@/data/services'
import { MagicCard } from '@/components/ui/MagicCard'
import { TextAnimate } from '@/components/ui/TextAnimate'

/*
 * Contrast verification (RAYA palette):
 * - Warm Ivory (#F1EEE3) on Deep Sage (#4B5A50 / #3A463E / #2B342E): ~6.8:1+ (passes WCAG AAA/AA)
 * - Deep Sage (#4B5A50) on Warm Ivory (#F1EEE3): ~6.8:1 (passes WCAG AA)
 * - Warm Ivory (#F1EEE3) on Vibrant Vermilion (#F20B0B): ~3.8:1 (passes WCAG AA Large Text >= 18px bold)
 * - Sage-to-Vermilion gradient headline (30px–48px bold) on Warm Ivory: large display text, never small body text.
 */

const CARD_GRADIENTS: Record<string, string> = {
  fullstack:
    'radial-gradient(ellipse 85% 55% at 15% 0%, rgba(241, 238, 227, 0.14) 0%, transparent 65%), radial-gradient(ellipse 75% 55% at 95% 100%, rgba(242, 11, 11, 0.18) 0%, transparent 65%), linear-gradient(155deg, #4B5A50 0%, #3A463E 52%, #2B342E 100%)',
  uiux:
    'radial-gradient(ellipse 80% 50% at 85% 0%, rgba(241, 238, 227, 0.16) 0%, transparent 65%), radial-gradient(ellipse 75% 55% at 10% 100%, rgba(242, 11, 11, 0.16) 0%, transparent 65%), linear-gradient(155deg, #46544B 0%, #36413A 52%, #252C27 100%)',
  automation:
    'radial-gradient(ellipse 85% 55% at 50% 0%, rgba(242, 11, 11, 0.24) 0%, transparent 65%), radial-gradient(ellipse 75% 50% at 15% 100%, rgba(241, 238, 227, 0.12) 0%, transparent 65%), linear-gradient(155deg, #4B5A50 0%, #3A463E 48%, #472525 100%)',
}

function ServiceFlipCard({
  service,
  isFlipped,
  onFlip,
  onClose,
}: {
  service: ServiceItem
  isFlipped: boolean
  onFlip: () => void
  onClose: () => void
}) {
  const shouldReduceMotion = useReducedMotion()
  const learnMoreRef = useRef<HTMLButtonElement>(null)
  const backBtnRef = useRef<HTMLButtonElement>(null)
  const wasFlipped = useRef(false)

  useEffect(() => {
    if (isFlipped) {
      wasFlipped.current = true
      const t = setTimeout(() => backBtnRef.current?.focus(), 120)
      return () => clearTimeout(t)
    } else if (wasFlipped.current) {
      wasFlipped.current = false
      learnMoreRef.current?.focus()
    }
  }, [isFlipped])

  const backId = `card-back-${service.id}`
  const cardBg = CARD_GRADIENTS[service.id] ?? CARD_GRADIENTS.fullstack

  return (
    <div
      className="relative min-h-[460px] sm:min-h-[440px] w-full md:last:col-span-2 lg:last:col-span-1"
      style={{ perspective: '1200px' }}
    >
      <motion.div
        className="relative w-full h-full min-h-[460px] sm:min-h-[440px]"
        style={{ transformStyle: 'preserve-3d' }}
        animate={
          shouldReduceMotion
            ? { rotateY: 0 }
            : { rotateY: isFlipped ? 180 : 0 }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0.2 }
            : { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }
        }
      >
        {/* FRONT FACE */}
        <div
          aria-hidden={isFlipped}
          className={`absolute inset-0 transition-all duration-300 ${
            isFlipped
              ? 'opacity-0 pointer-events-none'
              : 'opacity-100 pointer-events-auto hover:-translate-y-1'
          }`}
          style={{ backfaceVisibility: 'hidden' }}
        >
          <MagicCard
            glowFrom="#F20B0B"
            glowTo="#F1EEE3"
            orbSize={320}
            className={`h-full w-full shadow-elevated ${
              isFlipped ? 'bg-vermilion' : 'bg-ivory/20'
            }`}
          >
            <article
              className="relative flex h-full w-full flex-col justify-between p-7 text-ivory"
              style={{ background: cardBg }}
            >
              {/* Subtle diagonal glass sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(115deg, rgba(241, 238, 227, 0.1) 0%, transparent 38%, rgba(241, 238, 227, 0.04) 68%, transparent 100%)',
                }}
              />

              {/* Top-left pill */}
              <div className="relative z-10">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage-950/50 backdrop-blur-sm border border-ivory/20 text-xs font-mono uppercase tracking-wider text-ivory">
                  <span className="w-2 h-2 rounded-full bg-vermilion" />
                  {service.pill}
                </span>
              </div>

              {/* Lower half: Headline + 2 check bullets + Learn more */}
              <div className="relative z-10 mt-auto pt-8">
                <h3 className="text-2xl font-bold text-ivory leading-snug mb-5">
                  {service.headline}
                </h3>

                <ul className="space-y-3 mb-7">
                  {service.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-ivory/90 leading-relaxed"
                    >
                      <Check
                        className="w-4 h-4 text-vermilion shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <button
                  ref={learnMoreRef}
                  type="button"
                  onClick={onFlip}
                  aria-expanded={isFlipped}
                  aria-controls={backId}
                  className="relative z-30 w-full py-3 px-5 rounded-full bg-gradient-to-r from-vermilion to-[#C90909] text-ivory font-bold text-lg hover:from-[#D60A0A] hover:to-[#A80707] transition-all shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-vermilion"
                >
                  Learn more
                </button>
              </div>
            </article>
          </MagicCard>
        </div>

        {/* BACK FACE */}
        <div
          id={backId}
          aria-hidden={!isFlipped}
          className={`absolute inset-0 flex flex-col justify-between p-6 rounded-2xl text-ivory border border-vermilion shadow-elevated overflow-y-auto transition-opacity duration-200 ${
            isFlipped
              ? 'opacity-100 pointer-events-auto z-20'
              : 'opacity-0 pointer-events-none z-0'
          }`}
          style={{
            backfaceVisibility: 'hidden',
            transform: shouldReduceMotion ? 'none' : 'rotateY(180deg)',
            background: cardBg,
          }}
        >
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-xl font-bold text-ivory leading-tight">
                {service.backTitle}
              </h3>
              <span className="shrink-0 w-2 h-2 rounded-full bg-vermilion mt-2" />
            </div>

            <p className="text-xs text-ivory/85 leading-relaxed">
              {service.backSummary}
            </p>

            <div>
              <span className="block text-[11px] font-mono uppercase tracking-wider text-ivory/60 mb-1.5">
                Deliverables
              </span>
              <ul className="space-y-1.5">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs text-ivory/90"
                  >
                    <Check
                      className="w-3.5 h-3.5 text-vermilion shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 border-t border-ivory/15 space-y-2 text-xs">
              <div>
                <span className="font-mono uppercase tracking-wider text-[10px] text-ivory/60 block">
                  Typical stack / tools
                </span>
                <span className="text-ivory/90">{service.tools}</span>
              </div>
              <div>
                <span className="font-mono uppercase tracking-wider text-[10px] text-ivory/60 block">
                  Timeline
                </span>
                <span className="text-ivory/90">{service.timeline}</span>
              </div>
            </div>
          </div>

          <button
            ref={backBtnRef}
            type="button"
            onClick={onClose}
            className="relative z-30 mt-5 w-full py-3 px-4 min-h-[44px] rounded-full border border-ivory/35 text-ivory font-bold text-base hover:border-vermilion hover:bg-vermilion/20 transition-colors inline-flex items-center justify-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-vermilion"
          >
            <RotateCcw className="w-4 h-4 text-vermilion" aria-hidden="true" />
            <span>Back</span>
          </button>
        </div>
      </motion.div>
    </div>
  )
}

export function ServicesStack() {
  const [flippedId, setFlippedId] = useState<string | null>(null)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && flippedId !== null) {
        setFlippedId(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [flippedId])

  const stackLoop = [...TECH_STACK, ...TECH_STACK]

  return (
    <section
      id="services"
      data-header-theme="light"
      aria-labelledby="services-title"
      className="relative min-h-screen flex flex-col justify-center py-24 text-sage overflow-x-clip"
      style={{
        background:
          'radial-gradient(ellipse 80% 50% at 15% 20%, rgba(75, 90, 80, 0.16) 0%, transparent 65%), radial-gradient(ellipse 65% 45% at 85% 30%, rgba(242, 11, 11, 0.09) 0%, transparent 65%), radial-gradient(ellipse 75% 45% at 50% 78%, rgba(75, 90, 80, 0.14) 0%, transparent 72%), linear-gradient(to bottom, #F1EEE3 0%, #EAE6D9 55%, #E5E3D7 100%)',
      }}
    >
      {/* Architectural blueprint grid + subtle concentric studio rings */}
      <div
        aria-hidden="true"
        className="raya-studio-grid pointer-events-none absolute inset-0 opacity-85"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 14%, black 88%, black 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 14%, black 88%, black 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[780px] rounded-full border border-sage/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full border border-vermilion/10"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 w-full">
        {/* 1. Centered Heading Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-xs font-mono uppercase tracking-widest text-sage font-semibold border-b-2 border-vermilion pb-1 mb-5">
            What we do
          </span>

          <h2
            id="services-title"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15]"
          >
            <TextAnimate as="span" staggerDelay={0.035} className="block text-sage">
              Full-stack builds and design
            </TextAnimate>
            <TextAnimate
              as="span"
              staggerDelay={0.035}
              delayOffset={0.35}
              className="block mt-1"
              gradientColors={['#4B5A50', '#9C2A2A', '#F20B0B']}
            >
              from first sketch to live product.
            </TextAnimate>
          </h2>

          <p className="mt-5 text-[18px] text-sage-700 leading-relaxed">
            Two founders, one studio. Fast front ends, clear interfaces, and
            intelligent automation people enjoy using.
          </p>
        </div>

        {/* 2. Three Tall Rounded Flip Cards + 3. Upgraded Vermilion & Sage Glow Beneath */}
        <div className="relative">
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <ServiceFlipCard
                key={service.id}
                service={service}
                isFlipped={flippedId === service.id}
                onFlip={() => setFlippedId(service.id)}
                onClose={() => setFlippedId(null)}
              />
            ))}
          </div>

          {/* Multi-layered soft vermilion-to-sage radial glow under the cards */}
          <div
            aria-hidden="true"
            className="pointer-events-none mx-auto -mt-10 h-28 w-11/12 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(ellipse at 50% 45%, rgba(242, 11, 11, 0.28) 0%, rgba(75, 90, 80, 0.16) 45%, transparent 78%)',
            }}
          />
        </div>

        {/* 4. Tech Stack Strip */}
        <div className="mt-12 pt-8 border-t border-ivory-400">
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="w-2 h-2 rounded-full bg-vermilion" />
            <span className="text-xs font-mono uppercase tracking-widest text-sage font-semibold">
              Tech stack
            </span>
          </div>

          {shouldReduceMotion ? (
            <div className="flex flex-wrap items-center justify-center gap-3">
              {TECH_STACK.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-full border border-sage/60 bg-gradient-to-b from-ivory-50 to-ivory text-sage text-sm font-mono font-medium hover:from-sage hover:to-[#3A463E] hover:border-vermilion hover:text-ivory transition-all"
                >
                  {tech}
                </span>
              ))}
            </div>
          ) : (
            <div
              className="group relative w-full overflow-hidden"
              style={{
                maskImage:
                  'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
              }}
            >
              <div
                className="flex gap-3 w-max group-hover:[animation-play-state:paused]"
                style={{
                  animation: 'marquee-scroll 30s linear infinite',
                }}
              >
                {stackLoop.map((tech, idx) => (
                  <span
                    key={`${tech}-${idx}`}
                    className="shrink-0 px-4 py-2 rounded-full border border-sage/60 bg-gradient-to-b from-ivory-50 to-ivory text-sage text-sm font-mono font-medium hover:from-sage hover:to-[#3A463E] hover:border-vermilion hover:text-ivory transition-all cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
