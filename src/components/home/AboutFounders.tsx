'use client'

import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { GithubIcon, LinkedinIcon } from '@/components/icons/SocialIcons'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export function AboutFounders() {
  return (
    <section id="about" className="pt-32 pb-28 bg-ivory text-sage">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Eyebrow + heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="mb-16 text-center"
        >
          <motion.span variants={fadeUp} className="text-xs font-mono uppercase tracking-widest text-vermilion font-semibold block mb-3">
            Who we are
          </motion.span>
          <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-sage leading-tight">
            Two people. One studio.
          </motion.h1>
        </motion.div>

        {/* Blended portrait — desktop side-by-side, mobile stacked */}
        <div
          className="relative mx-auto mb-20"
          style={{ maxWidth: 820, height: 'clamp(320px, 68vh, 640px)' }}
          aria-label="Yashaswi PM and Prajwal T Raj, founders of RAYA studio"
        >
          {/* Desktop layout: grid with overlap */}
          <div className="hidden md:grid grid-cols-2 w-full h-full">
            {/* Yashaswi — feathered right edge */}
            <div
              className="relative overflow-hidden"
              style={{
                maskImage:
                  'linear-gradient(to right, black 60%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(to right, black 60%, transparent 100%)',
              }}
            >
              <Image
                src="/assets/yashaswi.jpg"
                alt="Yashaswi PM — Full-Stack Developer"
                fill
                className="object-cover object-center"
                priority
                sizes="(max-width: 820px) 50vw, 410px"
              />
            </div>
            {/* Prajwal — feathered left edge */}
            <div
              className="relative overflow-hidden"
              style={{
                maskImage:
                  'linear-gradient(to left, black 60%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(to left, black 60%, transparent 100%)',
              }}
            >
              <Image
                src="/assets/prajwal.jpg"
                alt="Prajwal T Raj — UI/UX Designer"
                fill
                className="object-cover object-center"
                sizes="(max-width: 820px) 50vw, 410px"
              />
            </div>
          </div>

          {/* Mobile stacked layout */}
          <div className="flex md:hidden flex-col h-full gap-2">
            <div
              className="relative flex-1 overflow-hidden rounded-xl"
              style={{
                maskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
              }}
            >
              <Image
                src="/assets/yashaswi.jpg"
                alt="Yashaswi PM — Full-Stack Developer"
                fill
                className="object-cover object-top"
                priority
                sizes="100vw"
              />
            </div>
            <div
              className="relative flex-1 overflow-hidden rounded-xl"
              style={{
                maskImage: 'linear-gradient(to top, black 70%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to top, black 70%, transparent 100%)',
              }}
            >
              <Image
                src="/assets/prajwal.jpg"
                alt="Prajwal T Raj — UI/UX Designer"
                fill
                className="object-cover object-top"
                sizes="100vw"
              />
            </div>
          </div>
        </div>

        {/* Bio cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Yashaswi */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp}
            className="p-8 rounded-2xl bg-ivory-100 border border-ivory-400/60 hover:border-sage-400 transition-colors"
          >
            <div className="mb-4">
              <span className="text-sm font-bold text-sage border-b-2 border-vermilion pb-0.5">
                Full-Stack Developer
              </span>
            </div>
            <h3 className="text-2xl font-bold text-sage mb-3">Yashaswi PM</h3>
            <p className="text-sm text-sage-700 leading-relaxed mb-5">
              I build full-stack web applications, from fast, clean front ends
              to reliable APIs and data pipelines. I care about performance,
              clear code, and products people enjoy using.
            </p>
            <div className="flex flex-wrap gap-1.5 mb-6">
              {['Next.js & TypeScript', 'Python & FastAPI', 'AI / RAG Pipelines', 'SQL & Prisma'].map((tag) => (
                <span key={tag} className="px-2.5 py-1 text-[11px] font-mono rounded-md bg-sage/10 text-sage-800">
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-ivory-400/60">
              <a
                href="https://github.com/pmyashaswi-hub"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono text-sage-700 hover:text-vermilion transition-colors"
                aria-label="Yashaswi PM on GitHub"
              >
                <GithubIcon className="w-4 h-4" />
                <span>github.com/pmyashaswi-hub</span>
              </a>
              <a href="#reel" className="text-xs font-mono font-semibold text-sage hover:text-vermilion transition-colors">
                Engineering work →
              </a>
            </div>
          </motion.div>

          {/* Prajwal */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={{ ...fadeUp, visible: { ...fadeUp.visible, transition: { duration: 0.6, delay: 0.1 } } }}
            className="p-8 rounded-2xl bg-ivory-100 border border-ivory-400/60 hover:border-sage-400 transition-colors"
          >
            <div className="mb-4">
              <span className="text-sm font-bold text-sage border-b-2 border-vermilion pb-0.5">
                UI/UX Designer
              </span>
            </div>
            <h3 className="text-2xl font-bold text-sage mb-3">Prajwal T Raj</h3>
            <p className="text-sm text-sage-700 leading-relaxed mb-5">
              I design interfaces that are simple to use and pleasant to look
              at. I turn research and ideas into clear layouts, prototypes, and
              design systems that developers can build from directly.
            </p>
            <div className="flex flex-wrap gap-1.5 mb-6">
              {['Figma & Design Systems', 'Wireframes & Prototypes', 'UI Motion', 'WCAG AA'].map((tag) => (
                <span key={tag} className="px-2.5 py-1 text-[11px] font-mono rounded-md bg-sage/10 text-sage-800">
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-ivory-400/60">
              <a
                href="https://github.com/Prajwaltraj"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono text-sage-700 hover:text-vermilion transition-colors"
                aria-label="Prajwal T Raj on GitHub"
              >
                <GithubIcon className="w-4 h-4" />
                <span>github.com/Prajwaltraj</span>
              </a>
              <a href="#reel" className="text-xs font-mono font-semibold text-sage hover:text-vermilion transition-colors">
                Design work →
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
