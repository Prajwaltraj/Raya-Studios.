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

function sanitise(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

// Official RAYA studio inbox — all contact inquiries are routed here only (never to personal founder emails)
const OFFICIAL_RAYA_EMAIL = 'meet.raya26@gmail.com'

// ── Nodemailer (optional SMTP) ──
async function sendEmail(data: z.infer<typeof schema>): Promise<boolean> {
  const smtpHost = process.env.SMTP_HOST
  const smtpPort = Number(process.env.SMTP_PORT) || 587
  const smtpUser = process.env.SMTP_USER
  const smtpPass = process.env.SMTP_PASS
  const contactTo = OFFICIAL_RAYA_EMAIL

  if (!smtpHost || !smtpUser || !smtpPass) {
    console.log(
      `[RAYA Contact] Inquiry from ${data.name} (${data.email}) saved to /admin. Configure SMTP_HOST, SMTP_USER, and SMTP_PASS in .env to also forward emails to ${contactTo}.`
    )
    return false
  }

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
    subject: `New RAYA inquiry from ${sanitise(data.name)} — ${data.services.join(', ')}`,
    text: [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Project Type: ${data.services.join(', ')}`,
      `Budget: ${data.budgetRange}`,
      `Timeline: ${data.timeline}`,
      `\nMessage:\n${data.brief}`,
    ].join('\n'),
    html: `
      <div style="font-family:Inter,system-ui,sans-serif;background:#F1EEE3;color:#4B5A50;padding:24px;border-radius:12px;">
        <h2 style="margin:0 0 12px;color:#4B5A50;">New Project Inquiry — RAYA</h2>
        <p><strong>Name:</strong> ${sanitise(data.name)}</p>
        <p><strong>Email:</strong> <a href="mailto:${sanitise(data.email)}">${sanitise(data.email)}</a></p>
        <p><strong>Project Type:</strong> ${sanitise(data.services.join(', '))}</p>
        <p><strong>Budget:</strong> ${sanitise(data.budgetRange)}</p>
        <p><strong>Timeline:</strong> ${sanitise(data.timeline)}</p>
        <hr style="border:none;border-top:1px solid #C8BEA3;margin:16px 0;" />
        <p style="white-space:pre-wrap;">${sanitise(data.brief)}</p>
      </div>
    `,
  })

  return true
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

    // Persist to DB (Prisma -> visible at /admin)
    let savedToDb = false
    let leadId: string | undefined
    try {
      const { prisma } = await import('@/lib/prisma')
      const lead = await prisma.contactLead.create({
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
      savedToDb = true
      leadId = lead.id
    } catch (dbErr) {
      console.error('[RAYA contact] DB write failed:', dbErr)
    }

    // Send email if SMTP is configured
    let emailSent = false
    try {
      emailSent = await sendEmail(data)
    } catch (mailErr) {
      console.error('[RAYA contact] Email failed:', mailErr)
    }

    if (!savedToDb && !emailSent) {
      return NextResponse.json(
        { error: 'Unable to save or send your message. Please email us directly at meet.raya26@gmail.com.' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      leadId,
      savedToDb,
      emailSent,
      message: 'Inquiry received. Yashaswi and Prajwal will reply within 24 hours.',
    })
  } catch (err: any) {
    console.error('[RAYA contact] Error:', err)
    return NextResponse.json(
      { error: 'Failed to process inquiry. Please try again or email us directly at meet.raya26@gmail.com.' },
      { status: 500 }
    )
  }
}
