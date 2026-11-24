import React from 'react'
import Link from 'next/link'
import { ShieldCheck, ArrowLeft, Terminal, Sparkles } from 'lucide-react'
import { ClientUserButton } from '@/components/auth/ClerkAuthProvider'

export const metadata = {
  title: 'Founder Portal & Telemetry | Yashaswi & Prajwal Studio',
  description: 'Confidential founder operations, traffic analytics, and prospective lead management.',
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-sage-950 text-ivory flex flex-col font-sans">
      {/* Isolated Admin Navigation Header */}
      <header className="border-b border-sage-800 bg-sage-900/90 backdrop-blur-md sticky top-0 z-40 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="p-1.5 rounded-lg text-sage-400 hover:text-ivory hover:bg-sage-800 transition-colors"
              title="Return to Public Website"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>

            <div className="h-4 w-[1px] bg-sage-700 hidden sm:block" />

            <div className="flex items-center gap-2">
              <span className="font-serif font-bold text-lg text-ivory">
                Studio Telemetry
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-vermilion/20 border border-vermilion/40 text-[11px] font-mono text-vermilion font-bold">
                <ShieldCheck className="w-3 h-3" />
                FOUNDERS ONLY
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="text-sage-400 hidden md:inline">
              Yashaswi PM × Prajwal T Raj
            </span>
            <ClientUserButton />
            <Link
              href="/"
              className="px-3 py-1.5 rounded-full bg-sage-800 hover:bg-sage-700 text-ivory text-xs transition-colors"
            >
              Exit to Site →
            </Link>
          </div>
        </div>
      </header>

      {/* Main Admin View */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 md:p-10">
        {children}
      </main>

      {/* Admin Minimal Footer */}
      <footer className="border-t border-sage-800 py-6 text-center text-xs font-mono text-sage-500">
        Confidential Internal Telemetry • Yashaswi & Prajwal Studio • SQLite Engine & Clerk Auth
      </footer>
    </div>
  )
}
