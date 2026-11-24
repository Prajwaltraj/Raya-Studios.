'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Code2, Palette, Sparkles, Terminal } from 'lucide-react'
import { STUDIO_META } from '@/data/studio'

export function Hero() {
  const [videoError, setVideoError] = useState(false)

  return (
    <section className="relative w-full h-screen min-h-[680px] flex items-center justify-center overflow-hidden bg-sage-950">
      {/* Background Media: Video with Fallback */}
      <div className="absolute inset-0 z-0">
        {!videoError ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/images/intro-poster.jpg"
            onError={() => setVideoError(true)}
            className="w-full h-full object-cover opacity-35 filter brightness-75 contrast-125 scale-105"
          >
            <source src="/videos/intro-reel.mp4" type="video/mp4" />
          </video>
        ) : null}

        {/* Fallback Animated Canvas Grid & Ambient Lighting if video file is not placed */}
        {videoError && (
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(75,90,80,0.6),rgba(17,20,18,0.95))]">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#323c36_1px,transparent_1px),linear-gradient(to_bottom,#323c36_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-25" />
          </div>
        )}

        {/* Translucent Deep Sage Editorial Overlay for WCAG AA typography legibility */}
        <div className="absolute inset-0 bg-sage-900/80 backdrop-blur-[2px]" />
        
        {/* Subtle Vermilion Ambient Glow */}
        <div className="absolute top-1/4 -right-24 w-96 h-96 bg-vermilion/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-sage-600/20 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-10 text-center flex flex-col items-center">
        {/* Editorial Sub-Pill */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sage-800/80 border border-sage-700/80 text-ivory text-xs font-mono mb-8 backdrop-blur-sm shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-vermilion animate-pulse" />
          <span>Yashaswi PM (Engineering) × Prajwal T Raj (UI/UX)</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-ivory font-bold tracking-tight leading-[1.15] max-w-4xl mb-8"
        >
          Full-stack engineering and thoughtful UI/UX design—building fast, intentional digital products from zero to launch.
        </motion.h1>

        {/* Value Proposition Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-base sm:text-lg text-ivory-300 max-w-2xl font-light leading-relaxed mb-10"
        >
          We bridge backend architecture, machine learning pipelines, and tactile design systems into cohesive web applications that convert.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-vermilion text-ivory font-medium text-sm hover:bg-vermilion-hover transition-all transform hover:-translate-y-0.5 active:translate-y-0 shadow-lg shadow-vermilion/20"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <a
            href="#reel"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-sage-800/80 hover:bg-sage-800 text-ivory border border-sage-750 text-sm font-medium transition-all"
          >
            <span>Explore Work Reel</span>
          </a>
        </motion.div>
      </div>

      {/* Pinned Animated Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-[11px] font-mono tracking-widest uppercase text-ivory-300/70">
          Scroll
        </span>
        <motion.a
          href="#about"
          aria-label="Scroll to About section"
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="p-2 rounded-full border border-sage-700/60 bg-sage-900/60 text-ivory-300 hover:text-ivory hover:border-vermilion transition-colors"
        >
          <ArrowDown className="w-4 h-4" />
        </motion.a>
      </motion.div>
    </section>
  )
}
