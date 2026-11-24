'use client'

import React, { useState } from 'react'
import { Hero } from '@/components/home/Hero'
import { AboutFounders } from '@/components/home/AboutFounders'
import { ProjectsReel } from '@/components/home/ProjectsReel'
import { ServicesMatrix } from '@/components/home/ServicesMatrix'
import { ProcessSection } from '@/components/home/ProcessSection'
import { ContactSection } from '@/components/home/ContactSection'

export default function HomePage() {
  const [preselectedService, setPreselectedService] = useState<string | null>(null)

  return (
    <div className="w-full">
      {/* 1. Full-Screen Hero */}
      <Hero />

      {/* 2. Co-Founders Side-by-Side Split */}
      <AboutFounders />

      {/* 3. 35mm Continuous Film-Strip Marquee & Case Study Reel */}
      <ProjectsReel />

      {/* 4. Split Services Matrix & Grouped Skills */}
      <ServicesMatrix onSelectService={(serviceKey) => setPreselectedService(serviceKey)} />

      {/* 5. Transparent 4-Step Process & Testimonials */}
      <ProcessSection />

      {/* 6. Contact Inquiry & Dual-Currency Quote Selector */}
      <ContactSection preselectedService={preselectedService} />
    </div>
  )
}
