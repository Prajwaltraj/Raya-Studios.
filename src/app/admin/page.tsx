import React from 'react'
import Link from 'next/link'
import { verifyAdminAuth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { AdminDashboardClient, SerializedLead, SerializedVisitor, AnalyticsSummary } from '@/components/admin/AdminDashboardClient'
import { ShieldAlert, ArrowLeft, KeyRound, Sparkles } from 'lucide-react'
import { ClientSignInButton } from '@/components/auth/ClerkAuthProvider'

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const auth = await verifyAdminAuth()

  // Strict Access Guard
  if (!auth.isAuthorized) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-6">
        <div className="max-w-md w-full p-8 rounded-2xl bg-sage-900 border border-sage-800 text-center space-y-6 shadow-2xl">
          <div className="w-14 h-14 rounded-full bg-vermilion/20 border border-vermilion/40 text-vermilion flex items-center justify-center mx-auto">
            <ShieldAlert className="w-7 h-7" />
          </div>

          <div>
            <h1 className="font-serif text-2xl font-bold text-ivory mb-2">
              Founder Access Restricted
            </h1>
            <p className="text-xs font-mono text-sage-400 leading-relaxed">
              {auth.reason || 'This portal is strictly reserved for studio co-founders Yashaswi PM and Prajwal T Raj.'}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-sage-950 border border-sage-800 text-xs font-mono text-sage-400 space-y-1 text-left">
            <span className="text-ivory font-bold block mb-1">Founder Access Instructions:</span>
            <p>1. Sign in with an authorized email (prajwaltraj213@gmail.com or pmyashaswi@gmail.com).</p>
            <p>2. Add Clerk keys in Vercel Environment Variables, or set DEV_ADMIN_BYPASS=true.</p>
          </div>

          <div className="flex flex-col gap-2 pt-2">
            <ClientSignInButton className="w-full py-2.5 rounded-full bg-vermilion text-ivory text-xs font-mono font-medium hover:bg-vermilion-hover transition-colors shadow-sm" />

            <Link
              href="/"
              className="w-full py-2.5 rounded-full bg-sage-800 text-ivory text-xs font-mono hover:bg-sage-750 transition-colors inline-flex items-center justify-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Public Site</span>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  // Fetch Database Records
  const now = new Date()
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
  const fourteenDaysAgo = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000)

  let leadsRaw: Awaited<ReturnType<typeof prisma.contactLead.findMany>> = []
  let visitorsRaw: Awaited<ReturnType<typeof prisma.noticedVisitor.findMany>> = []
  let eventsRaw: Awaited<ReturnType<typeof prisma.analyticsEvent.findMany>> = []

  try {
    ;[leadsRaw, visitorsRaw, eventsRaw] = await Promise.all([
      prisma.contactLead.findMany({
        orderBy: { createdAt: 'desc' },
      }),
      prisma.noticedVisitor.findMany({
        orderBy: { lastSeenAt: 'desc' },
      }),
      prisma.analyticsEvent.findMany({
        where: {
          createdAt: { gte: thirtyDaysAgo },
        },
        orderBy: { createdAt: 'asc' },
      }),
    ])
  } catch (dbErr) {
    console.error('Admin DB query fallback (database unavailable):', dbErr)
  }

  // Process Leads
  const leads: SerializedLead[] = leadsRaw.map((l) => {
    let parsedServices: string[] = []
    let parsedAddOns: string[] = []
    try {
      parsedServices = JSON.parse(l.services)
    } catch {
      parsedServices = [l.services]
    }
    try {
      parsedAddOns = JSON.parse(l.addOns)
    } catch {
      parsedAddOns = []
    }

    return {
      id: l.id,
      name: l.name,
      email: l.email,
      services: parsedServices,
      currency: l.currency,
      budgetRange: l.budgetRange,
      addOns: parsedAddOns,
      timeline: l.timeline,
      brief: l.brief,
      clerkUserId: l.clerkUserId,
      isClerkVerified: l.isClerkVerified,
      status: l.status,
      createdAt: l.createdAt.toISOString(),
    }
  })

  // Process Visitors
  const visitors: SerializedVisitor[] = visitorsRaw.map((v) => ({
    id: v.id,
    clerkUserId: v.clerkUserId,
    email: v.email,
    name: v.name,
    visitCount: v.visitCount,
    firstSeenAt: v.firstSeenAt.toISOString(),
    lastSeenAt: v.lastSeenAt.toISOString(),
  }))

  // Analytics Metrics
  const totalViews30d = eventsRaw.length
  const totalViews7d = eventsRaw.filter((e) => e.createdAt >= sevenDaysAgo).length

  // Unique visitors approximation (by clerkUserId or device/userAgent hash)
  const distinctVisitors = new Set(
    eventsRaw.map((e) => e.clerkUserId || e.userAgent || e.id)
  )
  const uniqueVisitors = Math.max(distinctVisitors.size, visitors.length)

  const totalInquiries = leads.length
  const conversionRate =
    totalViews30d > 0
      ? `${((totalInquiries / totalViews30d) * 100).toFixed(1)}%`
      : `${totalInquiries > 0 ? '100%' : '0%'}`

  // Pipeline valuation logic: extract approximate figures
  let totalPipelineINR = 0
  let totalPipelineUSD = 0

  for (const lead of leads) {
    const b = lead.budgetRange.toLowerCase()
    if (lead.currency === 'INR' || b.includes('₹')) {
      if (b.includes('15k')) totalPipelineINR += 25000
      else if (b.includes('40k')) totalPipelineINR += 80000
      else if (b.includes('1.5l')) totalPipelineINR += 300000
      else if (b.includes('6l')) totalPipelineINR += 600000
      else totalPipelineINR += 25000
    } else {
      if (b.includes('1k')) totalPipelineUSD += 2000
      else if (b.includes('3k')) totalPipelineUSD += 5000
      else if (b.includes('8k')) totalPipelineUSD += 12000
      else if (b.includes('20k')) totalPipelineUSD += 20000
      else totalPipelineUSD += 1500
    }
  }

  const formatINR = (val: number) => {
    if (val >= 100000) return `₹${(val / 100000).toFixed(1)} Lakh`
    if (val >= 1000) return `₹${(val / 1000).toFixed(0)}k`
    return `₹${val}`
  }

  const formatUSD = (val: number) => {
    if (val >= 1000) return `$${(val / 1000).toFixed(1)}k`
    return `$${val}`
  }

  // Device split
  const desktopCount = eventsRaw.filter((e) => e.device === 'Desktop').length
  const mobileCount = eventsRaw.filter((e) => e.device === 'Mobile').length
  const totalEvents = eventsRaw.length || 1
  const desktopPct = Math.round((desktopCount / totalEvents) * 100) || 75
  const mobilePct = 100 - desktopPct

  // Referrers
  const referrerCounts: Record<string, number> = {}
  for (const ev of eventsRaw) {
    if (ev.referrer) {
      let hostname = ev.referrer
      try {
        hostname = new URL(ev.referrer).hostname
      } catch {
        hostname = ev.referrer.slice(0, 30)
      }
      referrerCounts[hostname] = (referrerCounts[hostname] || 0) + 1
    }
  }
  const topReferrers = Object.entries(referrerCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([referrer, count]) => ({ referrer, count }))

  // Daily Trends (last 14 days)
  const dailyTrends: { date: string; views: number; inquiries: number }[] = []
  for (let i = 13; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000)
    const dateStr = d.toISOString().slice(0, 10)

    const views = eventsRaw.filter(
      (e) => e.createdAt.toISOString().slice(0, 10) === dateStr
    ).length

    const inquiries = leads.filter(
      (l) => l.createdAt.slice(0, 10) === dateStr
    ).length

    dailyTrends.push({
      date: dateStr,
      views,
      inquiries,
    })
  }

  const summary: AnalyticsSummary = {
    totalViews7d,
    totalViews30d,
    uniqueVisitors,
    totalInquiries,
    conversionRate,
    noticedUsersCount: visitors.length,
    pipelineINR: formatINR(totalPipelineINR),
    pipelineUSD: formatUSD(totalPipelineUSD),
    deviceSplit: {
      desktop: desktopPct,
      mobile: mobilePct,
    },
    topReferrers,
    dailyTrends,
  }

  return (
    <AdminDashboardClient
      initialLeads={leads}
      initialVisitors={visitors}
      summary={summary}
      adminUser={{
        email: auth.email,
        name: auth.name,
      }}
    />
  )
}
