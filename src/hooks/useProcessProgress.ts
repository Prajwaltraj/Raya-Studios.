'use client'

import { RefObject, useState, useEffect } from 'react'
import {
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion'

// Tune scroll range here: ['start 75%', 'end 75%'] draws the line as the section passes the viewport center
export const SCROLL_RANGE_OFFSET: ['start 75%', 'end 75%'] = ['start 75%', 'end 75%']

// Progress thresholds at which nodes 01–05 activate
const STEP_THRESHOLDS = [0.02, 0.25, 0.5, 0.75, 0.95] as const

export function useProcessProgress(sectionRef: RefObject<HTMLElement | null>) {
  const shouldReduceMotion = Boolean(useReducedMotion())
  const [activeStep, setActiveStep] = useState<number>(shouldReduceMotion ? 4 : 0)
  const [reachedSteps, setReachedSteps] = useState<boolean[]>(
    shouldReduceMotion ? [true, true, true, true, true] : [true, false, false, false, false]
  )

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: SCROLL_RANGE_OFFSET,
  })

  // Calm, precise smoothing with zero bounce
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.5,
  })

  const scaleX = useTransform(smoothProgress, [0, 1], [0, 1])
  const scaleY = useTransform(smoothProgress, [0, 1], [0, 1])
  const leadPercent = useTransform(smoothProgress, [0, 1], ['0%', '100%'])
  const glowLeft = useTransform(smoothProgress, [0, 1], ['10%', '90%'])

  useEffect(() => {
    if (shouldReduceMotion) {
      setActiveStep(4)
      setReachedSteps([true, true, true, true, true])
    }
  }, [shouldReduceMotion])

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (shouldReduceMotion) return

    let currentActive = 0
    const nextReached = STEP_THRESHOLDS.map((threshold, idx) => {
      const reached = latest >= threshold
      if (reached) currentActive = idx
      return reached
    })

    setActiveStep((prev) => (prev !== currentActive ? currentActive : prev))
    setReachedSteps((prev) => {
      if (prev.every((v, i) => v === nextReached[i])) return prev
      return nextReached
    })
  })

  return {
    scaleX,
    scaleY,
    leadPercent,
    glowLeft,
    activeStep,
    reachedSteps,
    shouldReduceMotion,
  }
}
