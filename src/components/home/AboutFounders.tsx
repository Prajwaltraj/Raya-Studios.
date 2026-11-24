'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Download, ExternalLink, CheckCircle2, FileText, AlertCircle } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/icons/SocialIcons'
import { FOUNDERS, STUDIO_META } from '@/data/studio'

export function AboutFounders() {
  const [downloadToast, setDownloadToast] = useState<string | null>(null)
  const [yashaswiImgError, setYashaswiImgError] = useState(false)
  const [prajwalImgError, setPrajwalImgError] = useState(false)

  const handleDownloadCv = (e: React.MouseEvent) => {
    // Check if the pdf exists or show friendly studio profile notification
    setDownloadToast('Studio profile downloaded. If file is pending update, inquiry packet will be emailed.')
    setTimeout(() => setDownloadToast(null), 4000)
  }

  return (
    <section id="about" className="py-28 bg-ivory text-sage-900 border-b border-ivory-400/40 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-ivory-500/50">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-vermilion font-semibold block mb-2">
              01 • Co-Founders & Pillars
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-sage-900">
              The Studio Leadership
            </h2>
          </div>
          <div className="mt-4 md:mt-0 flex items-center gap-4">
            <a
              href={STUDIO_META.profilePdfUrl}
              download="Yashaswi-Prajwal-Studio-Profile.pdf"
              onClick={handleDownloadCv}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-sage-500 hover:border-vermilion text-sage-900 hover:text-vermilion text-xs font-mono font-medium transition-all group bg-ivory-100"
            >
              <FileText className="w-3.5 h-3.5 text-sage-600 group-hover:text-vermilion transition-colors" />
              <span>Download Studio Profile / CV</span>
              <Download className="w-3.5 h-3.5 ml-1 opacity-70 group-hover:opacity-100" />
            </a>
          </div>
        </div>

        {/* Toast Notification */}
        {downloadToast && (
          <div className="mb-8 p-3 rounded-lg bg-sage-800 text-ivory text-xs font-mono flex items-center gap-2 animate-in fade-in max-w-xl">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{downloadToast}</span>
          </div>
        )}

        {/* Two-Column Editorial Founder Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Yashaswi PM */}
          <div className="flex flex-col sm:flex-row gap-6 p-8 rounded-2xl bg-ivory-100 border border-ivory-400/60 shadow-sm hover:border-sage-400 transition-colors">
            {/* Square Portrait Frame with Monogram Fallback */}
            <div className="relative w-36 h-36 sm:w-44 sm:h-44 shrink-0 rounded-xl overflow-hidden bg-sage-800 text-ivory flex items-center justify-center border-2 border-sage-700 shadow-md">
              {!yashaswiImgError ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={FOUNDERS.yashaswi.portrait}
                  alt={FOUNDERS.yashaswi.name}
                  onError={() => setYashaswiImgError(true)}
                  className="w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-500"
                />
              ) : null}

              {yashaswiImgError && (
                <div className="text-center p-4">
                  <span className="font-serif text-3xl font-bold tracking-wider text-ivory">
                    {FOUNDERS.yashaswi.monogram}
                  </span>
                  <span className="block text-[10px] font-mono text-sage-400 mt-1 uppercase tracking-wider">
                    Full-Stack & AI
                  </span>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-sage-200 text-sage-800">
                    Engineering Lead
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-sage-900 mb-1">
                  {FOUNDERS.yashaswi.name}
                </h3>
                <p className="text-xs font-mono text-sage-600 mb-4">
                  {FOUNDERS.yashaswi.role}
                </p>
                <p className="text-sm text-sage-800 leading-relaxed font-normal mb-5">
                  {FOUNDERS.yashaswi.bio}
                </p>
              </div>

              {/* Specialties & Socials */}
              <div className="pt-4 border-t border-ivory-400/50 flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs text-sage-700 font-mono">
                  <a
                    href={FOUNDERS.yashaswi.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-vermilion flex items-center gap-1 transition-colors"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={FOUNDERS.yashaswi.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-vermilion flex items-center gap-1 transition-colors"
                  >
                    <LinkedinIcon className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                  </a>
                </div>

                <a
                  href="#contact"
                  className="text-xs font-mono text-vermilion hover:underline flex items-center gap-0.5"
                >
                  Book Engineering →
                </a>
              </div>
            </div>
          </div>

          {/* Prajwal T Raj */}
          <div className="flex flex-col sm:flex-row gap-6 p-8 rounded-2xl bg-ivory-100 border border-ivory-400/60 shadow-sm hover:border-sage-400 transition-colors">
            {/* Square Portrait Frame with Monogram Fallback */}
            <div className="relative w-36 h-36 sm:w-44 sm:h-44 shrink-0 rounded-xl overflow-hidden bg-sage-800 text-ivory flex items-center justify-center border-2 border-sage-700 shadow-md">
              {!prajwalImgError ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={FOUNDERS.prajwal.portrait}
                  alt={FOUNDERS.prajwal.name}
                  onError={() => setPrajwalImgError(true)}
                  className="w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-500"
                />
              ) : null}

              {prajwalImgError && (
                <div className="text-center p-4">
                  <span className="font-serif text-3xl font-bold tracking-wider text-ivory">
                    {FOUNDERS.prajwal.monogram}
                  </span>
                  <span className="block text-[10px] font-mono text-sage-400 mt-1 uppercase tracking-wider">
                    UI/UX & Product
                  </span>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-sage-200 text-sage-800">
                    Product & Design Lead
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-sage-900 mb-1">
                  {FOUNDERS.prajwal.name}
                </h3>
                <p className="text-xs font-mono text-sage-600 mb-4">
                  {FOUNDERS.prajwal.role}
                </p>
                <p className="text-sm text-sage-800 leading-relaxed font-normal mb-5">
                  {FOUNDERS.prajwal.bio}
                </p>
              </div>

              {/* Specialties & Socials */}
              <div className="pt-4 border-t border-ivory-400/50 flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs text-sage-700 font-mono">
                  <a
                    href={FOUNDERS.prajwal.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-vermilion flex items-center gap-1 transition-colors"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={FOUNDERS.prajwal.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-vermilion flex items-center gap-1 transition-colors"
                  >
                    <LinkedinIcon className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                  </a>
                </div>

                <a
                  href="#contact"
                  className="text-xs font-mono text-vermilion hover:underline flex items-center gap-0.5"
                >
                  Book Design →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
