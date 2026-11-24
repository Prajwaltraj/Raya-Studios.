'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { useClientUser } from '@/components/auth/ClerkAuthProvider'

export function AnalyticsTracker() {
  const pathname = usePathname()
  const auth = useClientUser()
  const lastTrackedPath = useRef<string | null>(null)

  useEffect(() => {
    // Prevent duplicate track calls for the exact same path
    if (lastTrackedPath.current === pathname) return
    lastTrackedPath.current = pathname

    // Avoid logging internal admin or api paths from the client tracker
    if (pathname.startsWith('/admin') || pathname.startsWith('/api')) return

    const trackPageView = async () => {
      try {
        const isMobile = window.innerWidth < 768
        const referrer = document.referrer || null
        const isNoticed = Boolean(auth?.isSignedIn)
        const clerkUserId = (auth?.user as any)?.id || null

        await fetch('/api/analytics/track', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            path: pathname,
            referrer,
            device: isMobile ? 'Mobile' : 'Desktop',
            isNoticed,
            clerkUserId,
            userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : null,
          }),
        })
      } catch (err) {
        // Silently swallow analytics error in client
      }
    }

    // Delay slightly to ensure page has rendered
    const timeoutId = setTimeout(trackPageView, 600)
    return () => clearTimeout(timeoutId)
  }, [pathname, auth?.isSignedIn, auth?.user])

  return null
}
