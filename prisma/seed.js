const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  console.log('Seeding studio demo data...')

  const existingCount = await prisma.contactLead.count()
  if (existingCount > 0) {
    console.log('Database already has leads, skipping seed.')
    return
  }

  const now = new Date()
  const daysAgo = (days) => new Date(now.getTime() - days * 24 * 60 * 60 * 1000)

  // 1. Seed Leads
  await prisma.contactLead.createMany({
    data: [
      {
        name: 'Arjun Mehta',
        email: 'arjun@venturecraft.ai',
        services: JSON.stringify(['Full-Stack Web App', 'AI Integration']),
        currency: 'INR',
        budgetRange: '₹1.5L – ₹6L (Custom Brand / E-Com)',
        addOns: JSON.stringify(['Domain & Cloud Hosting Setup']),
        timeline: '4 – 6 Weeks (Standard)',
        brief: 'We are launching an agentic workflow studio for legal contracts and need a rock-solid Next.js frontend with FastAPI streaming endpoints and a high-converting landing experience.',
        clerkUserId: 'user_2sArjun991',
        isClerkVerified: true,
        status: 'In Discovery',
        createdAt: daysAgo(2),
      },
      {
        name: 'Elena Rostova',
        email: 'elena.rostova@nordichealth.ch',
        services: JSON.stringify(['UI/UX Design', 'Design System']),
        currency: 'USD',
        budgetRange: '$8k – $20k (Custom Brand / E-Com)',
        addOns: JSON.stringify(['Copywriting & Visual Assets', 'Monthly Maintenance & Security Retainer']),
        timeline: '2 – 3 Months (Comprehensive)',
        brief: 'Seeking a comprehensive Figma design system and clinical dashboard redesign for our molecular biomarker diagnostics suite. High-contrast accessibility and clean data visualization are paramount.',
        clerkUserId: null,
        isClerkVerified: false,
        status: 'New',
        createdAt: daysAgo(1),
      },
      {
        name: 'Siddharth Rao',
        email: 'siddharth@kavachnetworks.in',
        services: JSON.stringify(['Full-Stack Web App', 'Website Redesign']),
        currency: 'INR',
        budgetRange: '₹40k – ₹1.5L (Business / CMS)',
        addOns: JSON.stringify(['Domain & Cloud Hosting Setup']),
        timeline: '2 – 3 Weeks (Sprint)',
        brief: 'Need our cybersecurity product website redesigned and migrated to Next.js with sub-second page loads and dark editorial branding similar to CBC 2.0.',
        clerkUserId: 'user_2sSid772',
        isClerkVerified: true,
        status: 'Contacted',
        createdAt: daysAgo(5),
      },
    ],
  })

  // 2. Seed Noticed Visitors
  await prisma.noticedVisitor.createMany({
    data: [
      {
        clerkUserId: 'user_2sArjun991',
        email: 'arjun@venturecraft.ai',
        name: 'Arjun Mehta',
        visitCount: 6,
        firstSeenAt: daysAgo(7),
        lastSeenAt: daysAgo(1),
      },
      {
        clerkUserId: 'user_2sSid772',
        email: 'siddharth@kavachnetworks.in',
        name: 'Siddharth Rao',
        visitCount: 3,
        firstSeenAt: daysAgo(5),
        lastSeenAt: daysAgo(2),
      },
      {
        clerkUserId: 'user_2sMaya441',
        email: 'maya.patel@designfrontier.co',
        name: 'Maya Patel',
        visitCount: 2,
        firstSeenAt: daysAgo(3),
        lastSeenAt: daysAgo(3),
      },
    ],
  })

  // 3. Seed Analytics Events across last 14 days
  const events = []
  const paths = [
    '/',
    '/work/travel-sathiii',
    '/work/cbc-2-0-national-hackathon-platform',
    '/work/explainable-neonatal-risk-predictor',
    '/work/contactmanager-cloud',
  ]
  const referrers = [
    'https://github.com/Prajwaltraj',
    'https://linkedin.com/in/prajwaltraj',
    'https://news.ycombinator.com',
    'https://x.com',
    null,
  ]

  for (let i = 13; i >= 0; i--) {
    const dayDate = daysAgo(i)
    const count = Math.floor(Math.random() * 6) + 3
    for (let j = 0; j < count; j++) {
      events.push({
        path: paths[Math.floor(Math.random() * paths.length)],
        referrer: referrers[Math.floor(Math.random() * referrers.length)],
        device: Math.random() > 0.35 ? 'Desktop' : 'Mobile',
        isNoticed: Math.random() > 0.7,
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
        createdAt: new Date(dayDate.getTime() + j * 3600 * 1000),
      })
    }
  }

  await prisma.analyticsEvent.createMany({ data: events })

  console.log(`Successfully seeded ${events.length} analytics events and leads!`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
