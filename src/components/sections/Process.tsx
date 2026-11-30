'use client'

import React, { useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { PROCESS_STEPS, ProcessStep } from '@/data/process'
import { useProcessProgress } from '@/hooks/useProcessProgress'
import { TextAnimate } from '@/components/ui/TextAnimate'

// Tunable animation constants
const STAGGER_DELAY_SEC = 0.15
const REVEAL_DURATION_SEC = 0.8
const PULSE_DURATION_SEC = 0.9
const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

function StepItem({
  step,
  index,
  total,
  isReached,
  isActive,
  shouldReduceMotion,
  variant,
}: {
  step: ProcessStep
  index: number
  total: number
  isReached: boolean
  isActive: boolean
  shouldReduceMotion: boolean
  variant: 'desktop' | 'mobile'
}) {
  const itemRef = useRef<HTMLLIElement>(null)
  const inView = useInView(itemRef, { amount: 0.4, once: true })

  const stepCounterLabel = `Step ${step.number} of ${String(total).padStart(2, '0')}`

  const cardAnimation = shouldReduceMotion
    ? { initial: { opacity: 1 }, animate: { opacity: 1 }, transition: { duration: 0.2 } }
    : {
        initial: { opacity: 0, y: 28, filter: 'blur(6px)' },
        animate: inView
          ? { opacity: 1, y: 0, filter: 'blur(0px)' }
          : { opacity: 0, y: 28, filter: 'blur(6px)' },
        transition: {
          duration: REVEAL_DURATION_SEC,
          delay: index * STAGGER_DELAY_SEC,
          ease: REVEAL_EASE,
        },
      }

  if (variant === 'mobile') {
    return (
      <li
        ref={itemRef}
        tabIndex={0}
        className="group relative pl-14 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vermilion rounded-xl"
      >
        {/* Node on the left vertical line (24px from edge) */}
        <div className="absolute left-6 top-0.5 -translate-x-1/2 z-10 flex items-center justify-center">
          {/* Single vermilion pulse ring on activation */}
          {isReached && !shouldReduceMotion && (
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-vermilion pointer-events-none"
              initial={{ scale: 1, opacity: 0.6 }}
              animate={{ scale: 1.8, opacity: 0 }}
              transition={{ duration: PULSE_DURATION_SEC, ease: 'easeOut' }}
            />
          )}

          <motion.div
            animate={{
              scale: isActive && !shouldReduceMotion ? 1.08 : 1,
            }}
            transition={{ duration: 0.35, ease: REVEAL_EASE }}
            className={`w-8 h-8 rounded-full border-2 border-sage flex items-center justify-center transition-colors duration-300 ${
              isReached ? 'bg-sage text-ivory' : 'bg-ivory text-sage'
            }`}
          >
            <span className="text-xs font-bold">{step.number}</span>
          </motion.div>
        </div>

        {/* Step Content */}
        <motion.div {...cardAnimation}>
          <div className="h-4 mb-1">
            <AnimatePresence mode="wait">
              {isActive && (
                <motion.span
                  key={step.number}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="text-[11px] font-mono uppercase tracking-wider text-sage-600 block"
                >
                  {stepCounterLabel}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
          <h3 className="text-lg font-bold text-sage mb-1.5 inline-block relative">
            {step.title}
          </h3>
          <p className="text-sm text-sage-700 leading-relaxed">{step.description}</p>
        </motion.div>
      </li>
    )
  }

  return (
    <li
      ref={itemRef}
      tabIndex={0}
      className="group relative flex flex-col items-center text-center px-1 md:hover:-translate-y-1 transition-transform duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vermilion rounded-xl"
    >
      {/* Numbered Node */}
      <div className="relative z-10 flex items-center justify-center mb-5">
        {isReached && !shouldReduceMotion && (
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-vermilion pointer-events-none"
            initial={{ scale: 1, opacity: 0.6 }}
            animate={{ scale: 1.8, opacity: 0 }}
            transition={{ duration: PULSE_DURATION_SEC, ease: 'easeOut' }}
          />
        )}

        <motion.div
          animate={{
            scale: isActive && !shouldReduceMotion ? 1.08 : 1,
          }}
          transition={{ duration: 0.35, ease: REVEAL_EASE }}
          className={`w-8 h-8 rounded-full border-2 border-sage flex items-center justify-center transition-colors duration-300 ${
            isReached ? 'bg-sage text-ivory' : 'bg-ivory text-sage'
          }`}
        >
          <span className="text-xs font-bold">{step.number}</span>
        </motion.div>
      </div>

      {/* Step Counter + Title + Description */}
      <motion.div {...cardAnimation} className="w-full">
        <div className="h-4 mb-1.5 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {isActive && (
              <motion.span
                key={step.number}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="text-[11px] font-mono uppercase tracking-wider text-sage-600"
              >
                {stepCounterLabel}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <h3 className="text-base font-bold text-sage mb-2 inline-block relative pb-1">
          <span>{step.title}</span>
          <span
            aria-hidden="true"
            className="absolute left-0 bottom-0 h-[1.5px] w-full bg-vermilion scale-x-0 group-hover:scale-x-100 transition-transform duration-[400ms] ease-out origin-left"
          />
        </h3>

        <p className="text-xs text-sage-700 leading-relaxed">{step.description}</p>
      </motion.div>
    </li>
  )
}

export function Process() {
  const sectionRef = useRef<HTMLElement>(null)
  const {
    scaleX,
    scaleY,
    leadPercent,
    glowLeft,
    activeStep,
    reachedSteps,
    shouldReduceMotion,
  } = useProcessProgress(sectionRef)

  return (
    <section
      id="process"
      data-header-theme="light"
      ref={sectionRef}
      aria-labelledby="process-title"
      className="relative min-h-screen flex flex-col justify-center py-24 text-sage overflow-x-clip"
      style={{
        background:
          'radial-gradient(ellipse 75% 50% at 80% 25%, rgba(75, 90, 80, 0.16) 0%, transparent 65%), radial-gradient(ellipse 65% 45% at 20% 75%, rgba(242, 11, 11, 0.07) 0%, transparent 68%), linear-gradient(to bottom, #E5E3D7 0%, #DFDFD4 50%, #E7E5D9 100%)',
      }}
    >
      {/* Continuous architectural blueprint grid */}
      <div
        aria-hidden="true"
        className="raya-studio-grid pointer-events-none absolute inset-0 opacity-85"
      />
      {/* Subtle 3% inline SVG grain overlay (skipped under reduced motion) */}
      {!shouldReduceMotion && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.03]"
        >
          <filter id="process-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#process-grain)" />
        </svg>
      )}

      {/* Faint radial vermilion glow (opacity 0.08) moving horizontally with progress */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-[360px] h-[260px] rounded-full blur-3xl hidden md:block"
          style={{
            left: glowLeft,
            background: 'radial-gradient(circle, rgba(242, 11, 11, 0.08) 0%, transparent 70%)',
          }}
        />
      )}

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 w-full">
        {/* Header — exact existing copy */}
        <div className="mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-vermilion font-semibold block mb-2">
            How we work
          </span>
          <TextAnimate
            as="h2"
            id="process-title"
            staggerDelay={0.08}
            className="text-4xl sm:text-5xl font-bold tracking-tight text-sage"
          >
            Process
          </TextAnimate>
        </div>

        {/* Desktop & Tablet (md and up) — Horizontal Timeline */}
        <div className="hidden md:block relative">
          {/* Connecting horizontal line spanning the five columns */}
          <div
            aria-hidden="true"
            className="absolute top-4 left-[10%] right-[10%] h-[2px] bg-sage/15"
          >
            {shouldReduceMotion ? (
              <div className="h-full w-full bg-vermilion" />
            ) : (
              <>
                <motion.div
                  className="h-full w-full bg-vermilion origin-left"
                  style={{ scaleX }}
                />
                {/* Travelling Light */}
                <motion.span
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-vermilion"
                  style={{
                    left: leadPercent,
                    boxShadow: '0 0 12px 3px rgba(242, 11, 11, 0.4)',
                  }}
                />
              </>
            )}
          </div>

          <ol
            aria-label="Process steps"
            className="grid grid-cols-5 gap-3 lg:gap-6"
          >
            {PROCESS_STEPS.map((step, i) => (
              <StepItem
                key={step.number}
                step={step}
                index={i}
                total={PROCESS_STEPS.length}
                isReached={reachedSteps[i]}
                isActive={activeStep === i}
                shouldReduceMotion={shouldReduceMotion}
                variant="desktop"
              />
            ))}
          </ol>
        </div>

        {/* Mobile (below md) — Vertical Timeline */}
        <div className="md:hidden relative">
          {/* Vertical line 24px from left edge */}
          <div
            aria-hidden="true"
            className="absolute left-6 top-4 bottom-4 w-[2px] -translate-x-1/2 bg-sage/15"
          >
            {shouldReduceMotion ? (
              <div className="w-full h-full bg-vermilion" />
            ) : (
              <>
                <motion.div
                  className="w-full h-full bg-vermilion origin-top"
                  style={{ scaleY }}
                />
                {/* Travelling Light */}
                <motion.span
                  className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-vermilion"
                  style={{
                    top: leadPercent,
                    boxShadow: '0 0 12px 3px rgba(242, 11, 11, 0.4)',
                  }}
                />
              </>
            )}
          </div>

          <ol aria-label="Process steps" className="space-y-10">
            {PROCESS_STEPS.map((step, i) => (
              <StepItem
                key={step.number}
                step={step}
                index={i}
                total={PROCESS_STEPS.length}
                isReached={reachedSteps[i]}
                isActive={activeStep === i}
                shouldReduceMotion={shouldReduceMotion}
                variant="mobile"
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
