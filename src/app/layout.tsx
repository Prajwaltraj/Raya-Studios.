import type { Metadata, Viewport } from 'next'
import './globals.css'
import { ClerkAuthProvider } from '@/components/auth/ClerkAuthProvider'
import { AnalyticsTracker } from '@/components/analytics/AnalyticsTracker'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  title: 'RAYA — Full-Stack & UI/UX Studio',
  description:
    'RAYA is a two-person studio led by Yashaswi PM (full-stack developer) and Prajwal T Raj (UI/UX designer). We build fast, intentional digital products from zero to launch.',
  keywords: [
    'RAYA studio',
    'Yashaswi PM',
    'Prajwal T Raj',
    'Full-Stack Developer',
    'UI/UX Designer',
    'Next.js',
    'Product Studio',
    'Freelance',
    'Web Development',
    'Design Systems',
  ],
  authors: [{ name: 'Yashaswi PM' }, { name: 'Prajwal T Raj' }],
  icons: {
    icon: '/assets/logo.webp',
    apple: '/assets/logo.webp',
  },
  openGraph: {
    title: 'RAYA — Full-Stack & UI/UX Studio',
    description:
      'Full-stack engineering and thoughtful UI/UX design — building fast, intentional digital products from zero to launch.',
    type: 'website',
    locale: 'en_US',
    siteName: 'RAYA Studio',
    images: [
      {
        url: '/assets/logo.webp',
        width: 1200,
        height: 630,
        alt: 'RAYA Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RAYA — Full-Stack & UI/UX Studio',
    description: 'Full-stack engineering and thoughtful UI/UX design.',
    images: ['/assets/logo.webp'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Inter font — loads at browser runtime; system-ui fallback covers build time */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="min-h-screen bg-ivory text-sage antialiased"
        style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
      >
        <ClerkAuthProvider>
          <AnalyticsTracker />
          {children}
        </ClerkAuthProvider>
      </body>
    </html>
  )
}
