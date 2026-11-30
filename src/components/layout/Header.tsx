'use client'

import React, { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const NAV_LINKS = [
  { label: 'About', href: '/#about' },
  { label: 'Projects', href: '/#reel' },
  { label: 'Services', href: '/#services' },
  { label: 'Process', href: '/#process' },
  { label: 'Contact', href: '/#contact' },
]

export function Header() {
  const [isDark, setIsDark] = useState(true)
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  // Dynamic theme detection based on the intersecting section
  const checkTheme = useCallback(() => {
    setScrolled(window.scrollY > 30)

    const sections = document.querySelectorAll<HTMLElement>('[data-header-theme]')
    const headerY = 50
    let detectedTheme: 'dark' | 'light' = 'dark'

    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect()
      if (rect.top <= headerY && rect.bottom >= headerY) {
        const theme = sec.getAttribute('data-header-theme')
        if (theme === 'dark' || theme === 'light') {
          detectedTheme = theme
        }
      }
    })

    setIsDark(detectedTheme === 'dark')
  }, [])

  useEffect(() => {
    checkTheme()
    window.addEventListener('scroll', checkTheme, { passive: true })
    window.addEventListener('resize', checkTheme, { passive: true })
    return () => {
      window.removeEventListener('scroll', checkTheme)
      window.removeEventListener('resize', checkTheme)
    }
  }, [checkTheme])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  // Close mobile menu on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isDark
          ? 'bg-sage-950/80 backdrop-blur-md border-b border-ivory/10 py-3.5 sm:py-4'
          : 'bg-ivory/95 backdrop-blur-md border-b border-ivory-400/60 py-3 sm:py-3.5 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 flex items-center justify-between gap-4">
        {/* Logo & Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion rounded-lg group"
          aria-label="RAYA — Yashaswi PM × Prajwal T Raj — go to homepage"
        >
          <Image
            src="/assets/logo.webp"
            alt="RAYA studio logo"
            width={34}
            height={34}
            className="rounded-sm object-contain shrink-0"
            priority
          />
          <div className="flex items-center gap-2">
            <span
              className={`font-bold text-lg tracking-tight transition-colors ${
                isDark ? 'text-ivory group-hover:text-vermilion' : 'text-sage group-hover:text-vermilion'
              }`}
              style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
            >
              RAYA
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-vermilion shrink-0" />
            <span
              className={`hidden sm:inline text-xs font-mono tracking-tight transition-colors ${
                isDark ? 'text-ivory/70' : 'text-sage-500'
              }`}
            >
              Yashaswi × Prajwal
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav
          aria-label="Main navigation"
          className={`hidden lg:flex items-center gap-7 text-sm font-medium transition-colors ${
            isDark ? 'text-ivory/80' : 'text-sage-700'
          }`}
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`relative py-1 transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-vermilion hover:after:w-full after:transition-all after:duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion rounded ${
                isDark ? 'hover:text-ivory' : 'hover:text-sage'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions: Desktop CTA + Mobile hamburger */}
        <div className="flex items-center gap-3">
          {/* Desktop CTA */}
          <a
            href="/#contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2 text-xs font-bold rounded-full bg-vermilion text-ivory hover:bg-vermilion-hover transition-all transform hover:-translate-y-0.5 shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion ${
              isDark
                ? 'text-ivory hover:bg-sage-800/60'
                : 'text-sage hover:bg-ivory-200'
            }`}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile nav drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav"
          className={`lg:hidden border-t px-6 py-8 shadow-2xl transition-all ${
            isDark
              ? 'bg-sage-950/98 backdrop-blur-xl border-sage-800/80 text-ivory'
              : 'bg-ivory/98 backdrop-blur-xl border-ivory-400 text-sage'
          }`}
        >
          <div className="mb-4 pb-3 border-b border-current/10 flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-widest opacity-60">Navigation</span>
            <span className="text-xs font-mono text-vermilion">Yashaswi × Prajwal</span>
          </div>

          <nav className="flex flex-col gap-4 text-base font-medium mb-6" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 flex items-center justify-between hover:text-vermilion transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion rounded"
              >
                <span>{link.label}</span>
                <span className="text-xs font-mono opacity-40">→</span>
              </Link>
            ))}
          </nav>

          <a
            href="/#contact"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center gap-2 w-full text-center py-3.5 font-bold text-base rounded-full bg-vermilion text-ivory hover:bg-vermilion-hover transition-colors shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  )
}
