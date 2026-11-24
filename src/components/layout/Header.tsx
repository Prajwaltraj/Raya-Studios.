'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ArrowUpRight, ShieldCheck, Sparkles } from 'lucide-react'
import { ClientSignedIn, ClientSignedOut, ClientSignInButton, ClientUserButton, useClientUser } from '@/components/auth/ClerkAuthProvider'

const ADMIN_EMAILS = ['prajwaltraj1ga23ai034@gmail.com', 'yashaswi@example.com']

export function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const auth = useClientUser()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Check if current user is an admin
  const userEmails = (auth?.user as any)?.emailAddresses?.map((e: any) => e.emailAddress?.toLowerCase()) || []
  const isAdmin = userEmails.some((email: string) => ADMIN_EMAILS.includes(email))

  const isDarkHero = pathname === '/' && !scrolled

  const navLinks = [
    { label: 'About', href: '/#about' },
    { label: 'Reel', href: '/#reel' },
    { label: 'Services', href: '/#services' },
    { label: 'Process', href: '/#process' },
    { label: 'Contact', href: '/#contact' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isDarkHero
          ? 'bg-sage-950/40 backdrop-blur-md border-b border-sage-800/40 py-4 sm:py-5'
          : 'bg-ivory/95 backdrop-blur-md border-b border-ivory-400/60 py-3.5 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
        {/* Wordmark */}
        <Link href="/" className="group flex items-center gap-1.5 focus:outline-none">
          <span
            className={`font-serif font-bold text-lg md:text-xl tracking-tight transition-colors ${
              isDarkHero
                ? 'text-ivory group-hover:text-ivory-200'
                : 'text-sage-900 group-hover:text-sage-700'
            }`}
          >
            Yashaswi PM <span className={isDarkHero ? 'text-sage-400 font-sans font-normal mx-1' : 'text-sage-400 font-sans font-normal mx-1'}>×</span> Prajwal T Raj
          </span>
          <span className="inline-block w-2 h-2 rounded-full bg-vermilion group-hover:scale-125 transition-transform" />
        </Link>

        {/* Desktop Nav */}
        <nav
          className={`hidden lg:flex items-center gap-8 text-sm font-medium transition-colors ${
            isDarkHero ? 'text-ivory-200' : 'text-sage-700'
          }`}
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`py-1 relative transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-vermilion hover:after:w-full after:transition-all after:duration-200 ${
                isDarkHero ? 'hover:text-ivory' : 'hover:text-sage-950'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Admin link badge if admin or in dev */}
          {isAdmin && (
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-mono font-medium rounded-full bg-sage-800 text-ivory hover:bg-sage-900 transition-colors shadow-sm"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-vermilion" />
              <span>Admin</span>
            </Link>
          )}

          {/* Clerk Get Noticed / Profile */}
          <ClientSignedOut>
            <ClientSignInButton
              className={`px-3.5 py-2 text-xs font-medium rounded-full transition-all flex items-center gap-1.5 ${
                isDarkHero
                  ? 'text-ivory hover:text-ivory border border-sage-600/80 hover:border-ivory hover:bg-sage-800/60 backdrop-blur-xs'
                  : 'text-sage-800 hover:text-sage-950 border border-sage-300 hover:border-sage-500 hover:bg-ivory-100'
              }`}
            />
          </ClientSignedOut>
          <ClientSignedIn>
            <div className="flex items-center gap-2">
              <span className={`text-xs font-mono hidden xl:inline ${isDarkHero ? 'text-sage-400' : 'text-sage-600'}`}>
                Noticed Member
              </span>
              <ClientUserButton />
            </div>
          </ClientSignedIn>

          {/* Primary CTA button */}
          <a
            href="/#contact"
            className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-medium tracking-wide rounded-full bg-vermilion text-ivory hover:bg-vermilion-hover shadow-md transition-all transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`lg:hidden p-2 rounded-lg transition-colors ${
            isDarkHero
              ? 'text-ivory hover:bg-sage-800/50'
              : 'text-sage-800 hover:text-sage-950 hover:bg-ivory-200/50'
          }`}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className={`lg:hidden border-b px-6 py-6 animate-in slide-in-from-top-4 shadow-xl ${
            isDarkHero
              ? 'bg-sage-950 border-sage-800 text-ivory'
              : 'bg-ivory border-ivory-400/50 text-sage-900'
          }`}
        >
          <nav className="flex flex-col gap-4 text-base font-medium mb-6">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-vermilion transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className={`flex flex-col gap-3 pt-4 border-t ${isDarkHero ? 'border-sage-800' : 'border-ivory-400'}`}>
            <div className="flex items-center justify-between">
              <ClientSignedOut>
                <ClientSignInButton
                  className={`px-4 py-2 text-xs font-medium rounded-full transition-colors w-full text-center ${
                    isDarkHero
                      ? 'text-ivory border border-sage-700 hover:bg-sage-900'
                      : 'text-sage-800 border border-sage-300 hover:bg-ivory-100'
                  }`}
                />
              </ClientSignedOut>
              <ClientSignedIn>
                <div className="flex items-center gap-3">
                  <ClientUserButton />
                  <span className={`text-xs font-mono ${isDarkHero ? 'text-sage-400' : 'text-sage-600'}`}>
                    Noticed Member
                  </span>
                </div>
              </ClientSignedIn>
            </div>

            <a
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 text-xs font-medium rounded-full bg-vermilion text-ivory hover:bg-vermilion-hover transition-colors shadow-sm"
            >
              Start a Project
            </a>

            {isAdmin && (
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2 text-xs font-mono rounded-full bg-sage-800 text-ivory hover:bg-sage-700 transition-colors"
              >
                Go to Admin Dashboard →
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
