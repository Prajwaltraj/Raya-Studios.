import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { contactFormSchema } from '@/lib/schemas'

// Simple in-memory IP rate limiter: 5 submissions per 10 minutes
const ipRateLimitMap = new Map<string, { count: number; expiresAt: number }>()

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const windowMs = 10 * 60 * 1000 // 10 minutes
  const maxRequests = 5

  const record = ipRateLimitMap.get(ip)
  if (!record || now > record.expiresAt) {
    ipRateLimitMap.set(ip, { count: 1, expiresAt: now + windowMs })
    return true
  }

  if (record.count >= maxRequests) {
    return false
  }

  record.count += 1
  return true
}

// Basic HTML sanitization function
function sanitize(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
      req.headers.get('x-real-ip') ||
      '127.0.0.1'

    // Rate limiting check
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Too many submissions from this IP address. Please wait 10 minutes before trying again.' },
        { status: 429 }
      )
    }

    const body = await req.json()

    // Validate with Zod
    const parsed = contactFormSchema.safeParse(body)
    if (!parsed.success) {
      const errorMsg = parsed.error.errors.map((e) => e.message).join(', ')
      return NextResponse.json({ error: errorMsg }, { status: 400 })
    }

    const {
      name,
      email,
      services,
      currency,
      budgetRange,
      addOns,
      timeline,
      brief,
      clerkUserId,
      website_url,
    } = parsed.data

    // Honeypot spam check
    if (website_url && website_url.trim().length > 0) {
      // Silently accept honeypot triggers to fool bots without persisting
      return NextResponse.json({ success: true, message: 'Inquiry received.' })
    }

    const isClerkVerified = Boolean(clerkUserId && clerkUserId.trim() !== '')

    // Persist to Prisma ContactLead table
    const lead = await prisma.contactLead.create({
      data: {
        name: sanitize(name),
        email: sanitize(email.toLowerCase()),
        services: JSON.stringify(services),
        currency: currency || 'INR',
        budgetRange: sanitize(budgetRange),
        addOns: JSON.stringify(addOns || []),
        timeline: sanitize(timeline),
        brief: sanitize(brief),
        clerkUserId: clerkUserId || null,
        isClerkVerified,
        status: 'New',
      },
    })

    // If signed in, update/create NoticedVisitor record
    if (clerkUserId) {
      try {
        await prisma.noticedVisitor.upsert({
          where: { clerkUserId },
          update: {
            email: sanitize(email.toLowerCase()),
            name: sanitize(name),
            lastSeenAt: new Date(),
            visitCount: { increment: 1 },
          },
          create: {
            clerkUserId,
            email: sanitize(email.toLowerCase()),
            name: sanitize(name),
            visitCount: 1,
          },
        })
      } catch (upsertErr) {
        console.error('Error updating noticed visitor on lead submit:', upsertErr)
      }
    }

    return NextResponse.json({
      success: true,
      leadId: lead.id,
      message: 'Inquiry received successfully. Yashaswi and Prajwal will reply within 24 hours.',
    })
  } catch (error: any) {
    console.error('Contact submission error:', error)
    return NextResponse.json(
      { error: 'Failed to process inquiry. Please try again or reach out directly via email.' },
      { status: 500 }
    )
  }
}
