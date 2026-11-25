'use client'

import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

type Phase = 'video' | 'logo' | 'done'

interface IntroSequenceProps {
  onBreakStart?: () => void
  onComplete: () => void
}

const COLS = 6
const ROWS = 5

export function IntroSequence({ onBreakStart, onComplete }: IntroSequenceProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [phase, setPhase] = useState<Phase>('video')
  const [videoZooming, setVideoZooming] = useState(false)
  const [autoplayBlocked, setAutoplayBlocked] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  const finishIntro = useCallback(() => {
    setPhase('done')
    onComplete()
  }, [onComplete])

  const goToLogo = useCallback(() => {
    if (shouldReduceMotion) {
      finishIntro()
      return
    }
    setVideoZooming(true)
    setTimeout(() => setPhase('logo'), 1100)
  }, [shouldReduceMotion, finishIntro])

  useEffect(() => {
    if (shouldReduceMotion) {
      finishIntro()
      return
    }
    const video = videoRef.current
    if (!video) return

    const playPromise = video.play()
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        setAutoplayBlocked(true)
      })
    }

    const handleEnded = () => goToLogo()
    video.addEventListener('ended', handleEnded)
    return () => video.removeEventListener('ended', handleEnded)
  }, [shouldReduceMotion, goToLogo, finishIntro])

  if (phase === 'done') return null

  return (
    <div
      className={`fixed inset-0 z-[100] overflow-hidden ${
        phase === 'logo' ? 'bg-transparent pointer-events-none' : 'bg-sage-900'
      }`}
    >
      {/* PAGE 1: INTRO VIDEO */}
      <AnimatePresence>
        {phase === 'video' && (
          <motion.div
            key="intro-video"
            className="absolute inset-0 flex items-center justify-center bg-black"
            animate={
              videoZooming && !shouldReduceMotion
                ? { scale: 7, opacity: 0 }
                : { scale: 1, opacity: 1 }
            }
            transition={videoZooming ? { duration: 1.1, ease: [0.4, 0, 0.2, 1] } : {}}
          >
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              poster="/assets/logo.png"
              className="w-full h-full object-cover"
            >
              <source src="/assets/intro.mp4" type="video/mp4" />
            </video>
            {/* Soft sage overlay */}
            <div className="absolute inset-0 bg-sage-900/30 pointer-events-none" />

            {/* Skip / autoplay-blocked button */}
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: autoplayBlocked ? 0 : 1.0 }}
              onClick={goToLogo}
              className="absolute bottom-10 right-10 px-5 py-2.5 text-sm font-mono uppercase tracking-widest text-ivory border border-ivory/40 rounded-full hover:border-ivory transition-colors backdrop-blur-sm bg-black/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion pointer-events-auto"
              aria-label="Skip intro"
            >
              {autoplayBlocked ? 'Enter →' : 'Skip intro'}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PAGE 2: FULL-SCREEN LOGO & CUBE-SHATTER TRANSITION */}
      {phase === 'logo' && (
        <LogoCubeBreak onBreakStart={onBreakStart} onBreakDone={finishIntro} />
      )}
    </div>
  )
}

interface CubeSpec {
  id: string
  row: number
  col: number
  tx: number
  ty: number
  rotate: number
  delay: number
}

function LogoCubeBreak({
  onBreakStart,
  onBreakDone,
}: {
  onBreakStart?: () => void
  onBreakDone: () => void
}) {
  const [breaking, setBreaking] = useState(false)

  // Deterministic outward explosion vectors for each cube in the 6x5 grid
  const cubes = useMemo<CubeSpec[]>(() => {
    const list: CubeSpec[] = []
    const centerCol = (COLS - 1) / 2
    const centerRow = (ROWS - 1) / 2

    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        const dx = col - centerCol
        const dy = row - centerRow
        const dist = Math.hypot(dx, dy)
        // Deterministic pseudo-random jitter based on coordinates
        const seed = ((row * 7 + col * 13) % 11) - 5
        list.push({
          id: `${row}-${col}`,
          row,
          col,
          tx: dx * 95 + seed * 16,
          ty: dy * 95 - 40 + seed * 14,
          rotate: (dx * 12 + seed * 5),
          delay: dist * 0.06,
        })
      }
    }
    return list
  }, [])

  useEffect(() => {
    // Hold full-screen logo for 2.5s, then shatter into cubes
    const holdTimer = setTimeout(() => {
      setBreaking(true)
      onBreakStart?.()
    }, 2500)
    return () => clearTimeout(holdTimer)
  }, [onBreakStart])

  useEffect(() => {
    if (!breaking) return
    // Max delay (~0.25s) + 1.2s animation
    const doneTimer = setTimeout(onBreakDone, 1500)
    return () => clearTimeout(doneTimer)
  }, [breaking, onBreakDone])

  return (
    <motion.div
      className="fixed inset-0 w-screen h-screen overflow-hidden"
      initial={{ opacity: 0, scale: 1.08 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.75, ease: 'easeOut' }}
    >
      {cubes.map((cube) => {
        const cellW = 100 / COLS
        const cellH = 100 / ROWS
        return (
          <motion.div
            key={cube.id}
            className="absolute overflow-hidden bg-sage"
            style={{
              left: `${cube.col * cellW}vw`,
              top: `${cube.row * cellH}vh`,
              width: `${cellW + 0.1}vw`,
              height: `${cellH + 0.1}vh`,
            }}
            initial={{ x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 }}
            animate={
              breaking
                ? {
                    x: cube.tx,
                    y: cube.ty,
                    scale: 0.35,
                    rotate: cube.rotate,
                    opacity: 0,
                  }
                : { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 }
            }
            transition={
              breaking
                ? {
                    duration: 1.15,
                    delay: cube.delay,
                    ease: [0.4, 0, 0.2, 1],
                  }
                : {}
            }
          >
            {/* Full-viewport logo layer offset to align seamlessly across all cubes */}
            <div
              className="absolute bg-sage flex items-center justify-center"
              style={{
                width: '100vw',
                height: '100vh',
                left: `-${cube.col * cellW}vw`,
                top: `-${cube.row * cellH}vh`,
              }}
            >
              <img
                src="/assets/logo.png"
                alt="RAYA studio logo"
                className="w-full h-full object-contain"
              />
            </div>
          </motion.div>
        )
      })}
    </motion.div>
  )
}
