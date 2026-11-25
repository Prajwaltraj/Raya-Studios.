import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

// ── Rate limiter: 5 requests per 15 minutes per IP ──
const rateMap = new Map<string, { count: number; expiresAt: number }>()

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const windowMs = 15 * 60 * 1000 // 15 minutes
  const max = 5

  const rec = rateMap.get(ip)
  if (!rec || now > rec.expiresAt) {
    rateMap.set(ip, { count: 1, expiresAt: now + windowMs })
    return true
  }
  if (rec.count >= max) return false
  rec.count += 1
  return true
}

// ── Zod schema ──
const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email(),
  services: z.array(z.string()).min(1),
  currency: z.enum(['INR', 'USD']).default('INR'),
  budgetRange: z.string().min(1),
  addOns: z.array(z.string()).default([]),
  timeline: z.string().min(1),
  brief: z.string().trim().min(10).max(3000),
  clerkUserId: z.string().optional(),
  website_url: z.string().optional(), // honeypot
})

// ── Simple sanitise ──
function sanitise(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

// ── Nodemailer (optional SMTP) ──
async function sendEmail(data: z.infer<typeof schema>) {
  const smtpHost = process.env.SMTP_HOST
  const smtpPort = Number(process.env.SMTP_PORT) || 587
  const smtpUser = process.env.SMTP_USER
  const smtpPass = process.env.SMTP_PASS
  const contactTo = process.env.CONTACT_TO || smtpUser

  if (!smtpHost || !smtpUser || !smtpPass) {
    // Dev fallback — log to console
    console.log('[RAYA contact form] New inquiry (SMTP not configured):')
    console.log(JSON.stringify(data, null, 2))
    return
  }

  // Lazy-load nodemailer to avoid import errors if not installed
  const nodemailer = await import('nodemailer')
  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: { user: smtpUser, pass: smtpPass },
  })

  await transporter.sendMail({
    from: `"RAYA Contact Form" <${smtpUser}>`,
    to: contactTo,
    replyTo: data.email,
    subject: `New inquiry from ${sanitise(data.name)} — ${data.services.join(', ')}`,
    text: [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Services: ${data.services.join(', ')}`,
      `Budget: ${data.budgetRange}`,
      `Timeline: ${data.timeline}`,
      `\nMessage:\n${data.brief}`,
    ].join('\n'),
  })
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
      req.headers.get('x-real-ip') ||
      '127.0.0.1'

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Too many submissions. Please wait 15 minutes before trying again.' },
        { status: 429 }
      )
    }

    const body = await req.json()
    const parsed = schema.safeParse(body)

    if (!parsed.success) {
      const msg = parsed.error.errors.map((e) => e.message).join(', ')
      return NextResponse.json({ error: msg }, { status: 400 })
    }

    const data = parsed.data

    // Honeypot check
    if (data.website_url && data.website_url.trim().length > 0) {
      return NextResponse.json({ success: true, message: 'Inquiry received.' })
    }

    // Persist to DB (Prisma)
    try {
      const { prisma } = await import('@/lib/prisma')
      await prisma.contactLead.create({
        data: {
          name: sanitise(data.name),
          email: sanitise(data.email.toLowerCase()),
          services: JSON.stringify(data.services),
          currency: data.currency,
          budgetRange: sanitise(data.budgetRange),
          addOns: JSON.stringify(data.addOns),
          timeline: sanitise(data.timeline),
          brief: sanitise(data.brief),
          clerkUserId: data.clerkUserId || null,
          isClerkVerified: Boolean(data.clerkUserId),
          status: 'New',
        },
      })
    } catch (dbErr) {
      console.error('[RAYA contact] DB write failed:', dbErr)
      // Don't block the user — still send email
    }

    // Send email
    try {
      await sendEmail(data)
    } catch (mailErr) {
      console.error('[RAYA contact] Email failed:', mailErr)
    }

    return NextResponse.json({
      success: true,
      message: 'Inquiry received. Yashaswi and Prajwal will reply within 24 hours.',
    })
  } catch (err: any) {
    console.error('[RAYA contact] Error:', err)
    return NextResponse.json(
      { error: 'Failed to process inquiry. Please try again or email us directly.' },
      { status: 500 }
    )
  }
}
