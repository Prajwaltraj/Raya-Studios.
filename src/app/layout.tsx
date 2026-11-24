import type { Metadata } from 'next'
import './globals.css'
import { ClerkAuthProvider } from '@/components/auth/ClerkAuthProvider'
import { AnalyticsTracker } from '@/components/analytics/AnalyticsTracker'

export const metadata: Metadata = {
  title: 'Yashaswi PM × Prajwal T Raj | Full-Stack & UI/UX Product Studio',
  description:
    'Full-stack engineering and thoughtful UI/UX design—building fast, intentional digital products from zero to launch. Led by Yashaswi PM (Engineering & AI) and Prajwal T Raj (UI/UX & Product Architecture).',
  keywords: [
    'Yashaswi PM',
    'Prajwal T Raj',
    'Full-Stack Developer',
    'AI Engineer',
    'UI/UX Designer',
    'Product Architect',
    'Next.js',
    'FastAPI',
    'Design Systems',
  ],
  authors: [
    { name: 'Yashaswi PM' },
    { name: 'Prajwal T Raj' },
  ],
  openGraph: {
    title: 'Yashaswi PM × Prajwal T Raj | Full-Stack & UI/UX Product Studio',
    description:
      'Full-stack engineering and thoughtful UI/UX design—building fast, intentional digital products from zero to launch.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Yashaswi & Prajwal Studio',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..800;1,9..144,400..700&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-ivory text-sage-900 selection:bg-vermilion selection:text-ivory antialiased">
        <ClerkAuthProvider>
          <AnalyticsTracker />
          {children}
        </ClerkAuthProvider>
      </body>
    </html>
  )
}
