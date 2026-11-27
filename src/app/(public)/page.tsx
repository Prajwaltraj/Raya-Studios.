'use client'

import React, { useState } from 'react'
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion'
import { IntroSequence } from '@/components/home/IntroSequence'
import { AboutFounders } from '@/components/home/AboutFounders'
import { ProjectsReel } from '@/components/home/ProjectsReel'
import { ServicesStack } from '@/components/sections/ServicesStack'
import { ProcessSection } from '@/components/home/ProcessSection'
import { ContactSection } from '@/components/home/ContactSection'

export default function HomePage() {
  const [introComplete, setIntroComplete] = useState(false)
  const [siteVisible, setSiteVisible] = useState(false)
  const [preselectedService, setPreselectedService] = useState<string | null>(null)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <>
      {!introComplete && (
        <IntroSequence
          onBreakStart={() => setSiteVisible(true)}
          onComplete={() => {
            setSiteVisible(true)
            setIntroComplete(true)
          }}
        />
      )}

      {/* Subtle continuous 2px vermilion scroll-progress hairline tying all sections together */}
      {introComplete && !shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 h-[2px] bg-vermilion origin-left z-50 pointer-events-none"
          style={{ scaleX }}
        />
      )}

      <motion.div
        className="w-full"
        initial={{ opacity: 0, scale: 1.015 }}
        animate={
          siteVisible
            ? { opacity: 1, scale: 1 }
            : { opacity: 0, scale: 1.015 }
        }
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* About Founders (Dark Sage Portrait Stage) */}
        <AboutFounders />

        {/* 3D Projects Ring (Deep Sage Stage blending seamlessly from About -> Ivory) */}
        <ProjectsReel />

        {/* Services & Stack (Warm Ivory with Sage/Vermilion Depth) */}
        <ServicesStack />

        {/* Five-Step Process (Continuous Warm Ivory) */}
        <ProcessSection />

        {/* Contact Form (Warm Ivory dissolving into Deep Sage Footer) */}
        <ContactSection preselectedService={preselectedService} />
      </motion.div>
    </>
  )
}
