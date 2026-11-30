'use client'

import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

type Phase = 'video' | 'logo' | 'done'

interface IntroSequenceProps {
  onBreakStart?: () => void
  onComplete: () => void
}

const COLS = 5
const ROWS = 4

export function IntroSequence({ onBreakStart, onComplete }: IntroSequenceProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const transitioningRef = useRef(false)
  const [phase, setPhase] = useState<Phase>('video')
  const [videoZooming, setVideoZooming] = useState(false)
  const [autoplayBlocked, setAutoplayBlocked] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  const finishIntro = useCallback(() => {
    setPhase('done')
    onComplete()
  }, [onComplete])

  const goToLogo = useCallback(() => {
    if (transitioningRef.current) return
    transitioningRef.current = true
    if (shouldReduceMotion) {
      finishIntro()
      return
    }
    setVideoZooming(true)
    // Smooth overlap as the video zoom-out finishes
    setTimeout(() => setPhase('logo'), 850)
  }, [shouldReduceMotion, finishIntro])

  // Preload logo.webp immediately so it is decoded before the transition
  useEffect(() => {
    const img = new window.Image()
    img.src = '/assets/logo.webp'
  }, [])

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
    const handleError = () => goToLogo()
    video.addEventListener('ended', handleEnded)
    video.addEventListener('error', handleError)

    // Safety fallback in case the video stalls or never fires ended
    const safetyTimer = setTimeout(() => {
      if (!transitioningRef.current) goToLogo()
    }, 10500)

    return () => {
      video.removeEventListener('ended', handleEnded)
      video.removeEventListener('error', handleError)
      clearTimeout(safetyTimer)
    }
  }, [shouldReduceMotion, goToLogo, finishIntro])

  if (phase === 'done') return null

  return (
    <div
      className={`fixed inset-0 z-[100] overflow-hidden ${
        phase === 'logo' ? 'bg-transparent pointer-events-none' : 'bg-sage'
      }`}
    >
      {/* PAGE 1: INTRO VIDEO */}
      {phase === 'video' && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center bg-black will-change-transform"
          animate={
            videoZooming && !shouldReduceMotion
              ? { scale: 2.2, opacity: 0 }
              : { scale: 1, opacity: 1 }
          }
          transition={videoZooming ? { duration: 0.95, ease: [0.22, 1, 0.36, 1] } : {}}
        >
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            preload="metadata"
            poster="/assets/logo.webp"
            className="w-full h-full object-cover"
          >
            <source src="/assets/intro.mp4" type="video/mp4" />
          </video>

          {/* Soft sage overlay */}
          <div className="absolute inset-0 bg-sage-900/35 pointer-events-none" />

          {/* Centered Hero Title */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none"
          >
            <p className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-ivory drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] max-w-4xl leading-tight">
              Where Vision Meets Collaboration
            </p>
          </motion.div>

          {/* Skip / autoplay-blocked button */}
          <button
            type="button"
            onClick={goToLogo}
            className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 z-20 px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-mono uppercase tracking-widest text-ivory border border-ivory/40 rounded-full hover:border-ivory transition-colors backdrop-blur-sm bg-black/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion pointer-events-auto shadow-lg"
            aria-label="Skip intro"
          >
            {autoplayBlocked ? 'Enter →' : 'Skip intro'}
          </button>
        </motion.div>
      )}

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

  const cubes = useMemo<CubeSpec[]>(() => {
    const list: CubeSpec[] = []
    const centerCol = (COLS - 1) / 2
    const centerRow = (ROWS - 1) / 2

    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        const dx = col - centerCol
        const dy = row - centerRow
        const dist = Math.hypot(dx, dy)
        const seed = ((row * 7 + col * 13) % 11) - 5
        list.push({
          id: `${row}-${col}`,
          row,
          col,
          tx: dx * 110 + seed * 14,
          ty: dy * 110 - 30 + seed * 12,
          rotate: dx * 14 + seed * 5,
          delay: dist * 0.04,
        })
      }
    }
    return list
  }, [])

  useEffect(() => {
    // Hold full-screen logo for 2.3s, then shatter into cubes
    const holdTimer = setTimeout(() => {
      setBreaking(true)
      onBreakStart?.()
    }, 2300)
    return () => clearTimeout(holdTimer)
  }, [onBreakStart])

  useEffect(() => {
    if (!breaking) return
    const doneTimer = setTimeout(onBreakDone, 1350)
    return () => clearTimeout(doneTimer)
  }, [breaking, onBreakDone])

  // Render a crisp contained logo while holding, then swap to 20 GPU-accelerated cubes only when breaking
  if (!breaking) {
    return (
      <motion.div
        className="fixed inset-0 w-screen h-screen bg-sage overflow-hidden flex items-center justify-center will-change-transform"
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Crisp logo: properly placed and scaled for mobile screens without clipping */}
        <div className="relative w-full h-full flex items-center justify-center p-6 sm:p-12">
          <img
            src="/assets/logo.webp"
            alt="RAYA studio logo"
            className="w-auto h-auto max-w-[85vw] max-h-[72vh] sm:max-w-[70vw] sm:max-h-[70vh] object-contain object-center drop-shadow-[0_12px_36px_rgba(0,0,0,0.35)]"
          />
        </div>

        {/* Soft edge blend + subtle vermilion ambient aura */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, transparent 45%, rgba(75, 90, 80, 0.45) 100%)',
          }}
        />
        <motion.div
          className="absolute inset-0 m-auto w-[320px] h-[320px] sm:w-[540px] sm:h-[540px] rounded-full bg-vermilion/10 blur-3xl pointer-events-none"
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: [0.95, 1.08, 1], opacity: [0, 0.8, 0.6] }}
          transition={{ duration: 2.0, ease: 'easeInOut' }}
        />

        {/* Diagonal light-sweep sheen */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(115deg, transparent 35%, rgba(241, 238, 227, 0.14) 50%, transparent 65%)',
          }}
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ duration: 1.4, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.div>
    )
  }

  const cellW = 100 / COLS
  const cellH = 100 / ROWS

  return (
    <div className="fixed inset-0 w-screen h-screen overflow-hidden">
      {cubes.map((cube) => (
        <motion.div
          key={cube.id}
          className="absolute overflow-hidden bg-sage will-change-transform"
          style={{
            left: `${cube.col * cellW}vw`,
            top: `${cube.row * cellH}vh`,
            width: `${cellW + 0.1}vw`,
            height: `${cellH + 0.1}vh`,
          }}
          initial={{ x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 }}
          animate={{
            x: cube.tx,
            y: cube.ty,
            scale: 0.35,
            rotate: cube.rotate,
            opacity: 0,
          }}
          transition={{
            duration: 1.15,
            delay: cube.delay,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div
            className="absolute bg-sage flex items-center justify-center"
            style={{
              width: '100vw',
              height: '100vh',
              left: `-${cube.col * cellW}vw`,
              top: `-${cube.row * cellH}vh`,
            }}
          >
            <div className="relative w-full h-full flex items-center justify-center p-6 sm:p-12">
              <img
                src="/assets/logo.webp"
                alt="RAYA studio logo"
                className="w-auto h-auto max-w-[85vw] max-h-[72vh] sm:max-w-[70vw] sm:max-h-[70vh] object-contain object-center drop-shadow-[0_12px_36px_rgba(0,0,0,0.35)]"
              />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
