'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { GithubIcon, LinkedinIcon } from '@/components/icons/SocialIcons'
import { ArrowUp } from 'lucide-react'

const NAV = [
  { label: 'About', href: '/#about' },
  { label: 'Projects', href: '/#reel' },
  { label: 'Services', href: '/#services' },
  { label: 'Process', href: '/#process' },
  { label: 'Contact', href: '/#contact' },
]

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer data-header-theme="dark" className="bg-sage text-ivory pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-ivory/10">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/assets/logo.webp"
                alt="RAYA studio logo"
                width={40}
                height={40}
                loading="lazy"
                className="rounded-sm object-contain"
              />
              <span className="text-2xl font-bold text-ivory tracking-tight" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
                RAYA
              </span>
            </div>
            <p className="text-sm text-ivory/60 leading-relaxed max-w-sm">
              A two-person studio — Yashaswi PM and Prajwal T Raj — building
              fast, intentional digital products from zero to launch.
            </p>
          </div>

          {/* Nav */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-ivory/40 mb-4">Navigation</h4>
            <ul className="space-y-2.5">
              {NAV.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-ivory/70 hover:text-ivory hover:text-vermilion transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion rounded"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/admin"
                  className="text-xs font-mono text-ivory/50 hover:text-vermilion transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion rounded"
                >
                  Founder Inbox (/admin) →
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-ivory/40 mb-4">Connect</h4>
            <div className="space-y-3">
              {/* Yashaswi */}
              <div className="p-3.5 rounded-lg bg-ivory/5 border border-ivory/10">
                <p className="text-xs font-bold text-ivory mb-1.5">Yashaswi PM</p>
                <div className="flex items-center gap-4">
                  <a
                    href="https://github.com/pmyashaswi-hub"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-ivory/60 hover:text-ivory transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion rounded"
                    aria-label="Yashaswi PM on GitHub"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/yashaswi-pm"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-ivory/60 hover:text-ivory transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion rounded"
                    aria-label="Yashaswi PM on LinkedIn"
                  >
                    <LinkedinIcon className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>

              {/* Prajwal */}
              <div className="p-3.5 rounded-lg bg-ivory/5 border border-ivory/10">
                <p className="text-xs font-bold text-ivory mb-1.5">Prajwal T Raj</p>
                <div className="flex items-center gap-4">
                  <a
                    href="https://github.com/Prajwaltraj"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-ivory/60 hover:text-ivory transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion rounded"
                    aria-label="Prajwal T Raj on GitHub"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/prajwaltraj/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-ivory/60 hover:text-ivory transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion rounded"
                    aria-label="Prajwal T Raj on LinkedIn"
                  >
                    <LinkedinIcon className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/40 font-mono">
          <p>© {YEAR} RAYA. All rights reserved.</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 hover:text-ivory transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion rounded"
            aria-label="Back to top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
