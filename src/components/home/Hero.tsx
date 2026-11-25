'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full h-screen min-h-[680px] flex items-center justify-center overflow-hidden bg-sage"
    >
      {/* Sage gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-sage-800 via-sage to-sage-700" />
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_50%,rgba(241,238,227,0.3),transparent_60%)]" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-10 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sage-700/60 border border-ivory/20 text-ivory text-xs font-mono mb-8 backdrop-blur-sm"
        >
          <span className="w-2 h-2 rounded-full bg-vermilion animate-pulse" />
          <span>Yashaswi PM × Prajwal T Raj</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-ivory font-bold tracking-tight leading-[1.1] max-w-4xl mb-6"
          style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
        >
          Two people.
          <br />
          <span className="text-ivory/70">One studio.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-base sm:text-lg text-ivory/70 max-w-2xl leading-relaxed mb-10"
        >
          Full-stack engineering and thoughtful UI/UX design — building fast,
          intentional digital products from zero to launch.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-vermilion text-ivory font-bold text-lg hover:bg-vermilion-hover transition-all transform hover:-translate-y-0.5 shadow-lg shadow-vermilion/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-5 h-5" />
          </a>

          <a
            href="#reel"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-ivory/30 text-ivory hover:border-ivory/60 text-sm font-medium transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory"
          >
            <span>View Projects</span>
          </a>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="w-5 h-8 rounded-full border border-ivory/30 flex items-start justify-center pt-1.5"
        >
          <span className="w-1 h-2 rounded-full bg-ivory/50" />
        </motion.div>
      </motion.div>
    </section>
  )
}
