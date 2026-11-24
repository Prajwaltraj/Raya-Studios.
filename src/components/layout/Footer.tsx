'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Copy, Check, ArrowUpRight, Mail, Phone, Heart } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/icons/SocialIcons'
import { STUDIO_META, FOUNDERS } from '@/data/studio'

export function Footer() {
  const [copiedEmail, setCopiedEmail] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText(STUDIO_META.email)
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2500)
  }

  return (
    <footer className="bg-sage-900 text-ivory border-t border-sage-800 pt-20 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-sage-800">
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="font-serif text-2xl font-bold tracking-tight text-ivory">
                  Yashaswi PM <span className="text-sage-400 font-sans font-light">×</span> Prajwal T Raj
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-vermilion" />
              </div>
              <p className="text-sm text-ivory-300/80 leading-relaxed max-w-sm mb-6">
                Independent product studio partnering with founders, technical teams, and high-growth startups to build fast, scalable web apps and human-centered digital experiences.
              </p>
            </div>

            {/* Direct Contact Bar */}
            <div className="space-y-3">
              <button
                onClick={copyEmail}
                className="group flex items-center gap-2.5 text-xs font-mono text-ivory-200 bg-sage-800/80 hover:bg-sage-800 border border-sage-700 hover:border-vermilion/50 px-4 py-2.5 rounded-lg transition-all"
                title="Click to copy email address"
              >
                <Mail className="w-3.5 h-3.5 text-vermilion" />
                <span>{STUDIO_META.email}</span>
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400 ml-auto" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-sage-400 group-hover:text-ivory ml-auto transition-colors" />
                )}
              </button>

              <div className="flex items-center gap-2 text-xs font-mono text-ivory-300/70 px-4 py-2">
                <Phone className="w-3.5 h-3.5 text-sage-400" />
                <span>{STUDIO_META.phone}</span>
                <span className="text-sage-500 text-[10px] ml-auto">Direct Inquiries</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-sage-400 mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-ivory-200">
              <li>
                <a href="/#about" className="hover:text-vermilion transition-colors inline-flex items-center gap-1">
                  About Founders
                </a>
              </li>
              <li>
                <a href="/#reel" className="hover:text-vermilion transition-colors inline-flex items-center gap-1">
                  Project Film-Strip
                </a>
              </li>
              <li>
                <a href="/#services" className="hover:text-vermilion transition-colors inline-flex items-center gap-1">
                  Services & Capabilities
                </a>
              </li>
              <li>
                <a href="/#process" className="hover:text-vermilion transition-colors inline-flex items-center gap-1">
                  4-Step Process
                </a>
              </li>
              <li>
                <a href="/#contact" className="hover:text-vermilion transition-colors inline-flex items-center gap-1">
                  Request a Quote
                </a>
              </li>
              <li>
                <Link href="/admin" className="hover:text-vermilion transition-colors inline-flex items-center gap-1 font-mono text-xs text-sage-400">
                  Founder Dashboard →
                </Link>
              </li>
            </ul>
          </div>

          {/* Founder Channels */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-sage-400 mb-4">
              Connect With The Founders
            </h4>
            <div className="space-y-4">
              <div className="bg-sage-800/50 p-3.5 rounded-lg border border-sage-700/60">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-ivory">{FOUNDERS.yashaswi.name}</span>
                  <span className="text-[10px] font-mono text-sage-400">Full-Stack & AI</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-ivory-300">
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
              </div>

              <div className="bg-sage-800/50 p-3.5 rounded-lg border border-sage-700/60">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-ivory">{FOUNDERS.prajwal.name}</span>
                  <span className="text-[10px] font-mono text-sage-400">UI/UX & Architect</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-ivory-300">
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
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-sage-400 gap-4">
          <p>© {STUDIO_META.establishedYear} {STUDIO_META.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1">
              Engineered with Next.js, Clerk & Prisma
            </span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-vermilion" />
            <span>Bengaluru, India</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
