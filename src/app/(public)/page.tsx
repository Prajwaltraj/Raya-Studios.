'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { IntroSequence } from '@/components/home/IntroSequence'
import { AboutFounders } from '@/components/home/AboutFounders'
import { ProjectsReel } from '@/components/home/ProjectsReel'
import { ServicesMatrix } from '@/components/home/ServicesMatrix'
import { ProcessSection } from '@/components/home/ProcessSection'
import { ContactSection } from '@/components/home/ContactSection'

export default function HomePage() {
  const [introComplete, setIntroComplete] = useState(false)
  const [siteVisible, setSiteVisible] = useState(false)
  const [preselectedService, setPreselectedService] = useState<string | null>(null)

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
      <motion.div
        className="w-full"
        initial={{ opacity: 0 }}
        animate={siteVisible ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        {/* Page 3: About — blended founders photo + bios */}
        <AboutFounders />

        {/* Page 4: 35mm Film-Strip Projects Reel */}
        <ProjectsReel />

        {/* Page 5: Services Matrix */}
        <ServicesMatrix onSelectService={(key) => setPreselectedService(key)} />

        {/* Page 6: Five-Step Process */}
        <ProcessSection />

        {/* Page 7: Contact Form */}
        <ContactSection preselectedService={preselectedService} />
      </motion.div>
    </>
  )
}
