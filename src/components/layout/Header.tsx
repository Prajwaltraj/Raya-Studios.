'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const NAV_LINKS = [
  { label: 'About', href: '/#about' },
  { label: 'Projects', href: '/#reel' },
  { label: 'Services', href: '/#services' },
  { label: 'Process', href: '/#process' },
  { label: 'Contact', href: '/#contact' },
]

export function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  const isHero = false

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isHero
          ? 'bg-sage-950/50 backdrop-blur-md border-b border-ivory/10 py-4'
          : 'bg-ivory/95 backdrop-blur-md border-b border-ivory-400/60 py-3 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between gap-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion rounded"
          aria-label="RAYA — go to homepage"
        >
          <Image
            src="/assets/logo.webp"
            alt="RAYA studio logo"
            width={36}
            height={36}
            className="rounded-sm object-contain"
            priority
          />
          <span
            className={`font-bold text-lg tracking-tight transition-colors ${
              isHero ? 'text-ivory' : 'text-sage'
            }`}
            style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
          >
            RAYA
          </span>
        </Link>

        {/* Desktop nav */}
        <nav
          aria-label="Main navigation"
          className={`hidden lg:flex items-center gap-7 text-sm font-medium transition-colors ${
            isHero ? 'text-ivory/80' : 'text-sage-700'
          }`}
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`relative py-1 transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-vermilion hover:after:w-full after:transition-all after:duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion rounded ${
                isHero ? 'hover:text-ivory' : 'hover:text-sage'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <a
          href="/#contact"
          className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2 text-sm font-bold rounded-full bg-vermilion text-ivory hover:bg-vermilion-hover transition-all transform hover:-translate-y-0.5 shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion"
        >
          <span>Start a Project</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`lg:hidden p-2 rounded-lg transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion ${
            isHero
              ? 'text-ivory hover:bg-sage-800/50'
              : 'text-sage hover:bg-ivory-200'
          }`}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div
          id="mobile-nav"
          className={`lg:hidden border-t px-6 py-6 shadow-xl ${
            isHero
              ? 'bg-sage-950 border-sage-800 text-ivory'
              : 'bg-ivory border-ivory-400 text-sage'
          }`}
        >
          <nav className="flex flex-col gap-5 text-base font-medium mb-6" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="hover:text-vermilion transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion rounded"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <a
            href="/#contact"
            onClick={() => setMobileOpen(false)}
            className="block w-full text-center py-3 font-bold text-lg rounded-full bg-vermilion text-ivory hover:bg-vermilion-hover transition-colors shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion"
          >
            Start a Project
          </a>
        </div>
      )}
    </header>
  )
}
