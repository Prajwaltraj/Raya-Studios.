import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { analyticsTrackSchema } from '@/lib/schemas'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = analyticsTrackSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid tracking payload' }, { status: 400 })
    }

    const { path, referrer, device, isNoticed, clerkUserId, userAgent } = parsed.data

    // Persist to AnalyticsEvent table
    await prisma.analyticsEvent.create({
      data: {
        path: path.slice(0, 255),
        referrer: referrer ? referrer.slice(0, 500) : null,
        device: device || 'Desktop',
        isNoticed: Boolean(isNoticed),
        clerkUserId: clerkUserId || null,
        userAgent: userAgent ? userAgent.slice(0, 500) : null,
      },
    })

    // If clerkUserId is present, track visit in NoticedVisitor table
    if (clerkUserId) {
      try {
        await prisma.noticedVisitor.upsert({
          where: { clerkUserId },
          update: {
            lastSeenAt: new Date(),
            visitCount: { increment: 1 },
          },
          create: {
            clerkUserId,
            email: 'registered-visitor@clerk.user',
            visitCount: 1,
          },
        })
      } catch (upsertErr) {
        // Silently swallow visitor upsert error
      }
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    // Return 200/500 gracefully for tracking endpoint
    return NextResponse.json({ success: false }, { status: 500 })
  }
}
