'use client'

import React, { createContext, useContext, useState } from 'react'
import { ClerkProvider as RealClerkProvider, SignedIn as RealSignedIn, SignedOut as RealSignedOut, SignInButton as RealSignInButton, UserButton as RealUserButton, useUser as useRealUser } from '@clerk/nextjs'
import { X, KeyRound, Sparkles } from 'lucide-react'

// Check if a valid Clerk Publishable Key is present
const hasValidClerkKey = Boolean(
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY &&
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY.trim() !== '' &&
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY.startsWith('pk_')
)

interface FallbackAuthContextType {
  isLoaded: boolean
  isSignedIn: boolean
  user: null
  showSetupModal: boolean
  setShowSetupModal: (open: boolean) => void
}

const FallbackAuthContext = createContext<FallbackAuthContextType>({
  isLoaded: true,
  isSignedIn: false,
  user: null,
  showSetupModal: false,
  setShowSetupModal: () => {},
})

export function ClerkAuthProvider({ children }: { children: React.ReactNode }) {
  const [showSetupModal, setShowSetupModal] = useState(false)

  if (hasValidClerkKey) {
    return <RealClerkProvider>{children}</RealClerkProvider>
  }

  return (
    <FallbackAuthContext.Provider
      value={{
        isLoaded: true,
        isSignedIn: false,
        user: null,
        showSetupModal,
        setShowSetupModal,
      }}
    >
      {children}
      {showSetupModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-sage-950/70 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-md bg-ivory rounded-xl border border-sage-300 p-6 shadow-2xl text-sage-900">
            <button
              onClick={() => setShowSetupModal(false)}
              className="absolute top-4 right-4 p-1.5 text-sage-600 hover:text-sage-900 rounded-lg hover:bg-sage-100 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-vermilion/10 flex items-center justify-center text-vermilion">
                <KeyRound className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-sage-900">Get Noticed • Clerk Auth</h3>
                <p className="text-xs text-sage-600">Visitor authentication & founder access</p>
              </div>
            </div>

            <p className="text-sm text-sage-700 leading-relaxed mb-4">
              To activate live 1-click visitor sign-in and protected founder access, add your Clerk API keys to your local environment file:
            </p>

            <div className="bg-sage-900 text-ivory-100 p-3 rounded-lg text-xs font-mono mb-4 overflow-x-auto border border-sage-700">
              <p className="text-sage-400"># .env.local</p>
              <p>NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...</p>
              <p>CLERK_SECRET_KEY=sk_test_...</p>
            </div>

            <p className="text-xs text-sage-600 mb-5 leading-normal">
              Once added, visitors can sign in to automatically pre-fill contact forms, join the &quot;Noticed&quot; registry, and authorized founders gain full access to the <span className="font-mono text-sage-800">/admin</span> telemetry dashboard.
            </p>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowSetupModal(false)}
                className="px-4 py-2 text-xs font-medium bg-sage-500 hover:bg-sage-600 text-ivory rounded-lg transition-colors"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}
    </FallbackAuthContext.Provider>
  )
}

export function ClientSignedOut({ children }: { children: React.ReactNode }) {
  if (hasValidClerkKey) {
    return <RealSignedOut>{children}</RealSignedOut>
  }
  return <>{children}</>
}

export function ClientSignedIn({ children }: { children: React.ReactNode }) {
  if (hasValidClerkKey) {
    return <RealSignedIn>{children}</RealSignedIn>
  }
  return null
}

export function ClientSignInButton({
  children,
  className = '',
}: {
  children?: React.ReactNode
  className?: string
}) {
  const fallback = useContext(FallbackAuthContext)

  if (hasValidClerkKey) {
    return (
      <RealSignInButton mode="modal">
        <button className={className}>{children || 'Get Noticed'}</button>
      </RealSignInButton>
    )
  }

  return (
    <button
      onClick={() => fallback.setShowSetupModal(true)}
      className={className}
      title="Click to sign in via Clerk"
    >
      <Sparkles className="w-3.5 h-3.5 inline mr-1 text-vermilion" />
      {children || 'Get Noticed'}
    </button>
  )
}

export function ClientUserButton() {
  if (hasValidClerkKey) {
    return <RealUserButton afterSignOutUrl="/" />
  }
  return null
}

export function useClientUser() {
  const fallback = useContext(FallbackAuthContext)
  if (hasValidClerkKey) {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    return useRealUser()
  }
  return fallback
}
