import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyAdminAuth } from '@/lib/auth'

function escapeCsvField(field: any): string {
  if (field === null || field === undefined) return '""'
  const stringified = String(field).replace(/"/g, '""')
  return `"${stringified}"`
}

export async function GET(req: NextRequest) {
  const auth = await verifyAdminAuth()
  if (!auth.isAuthorized) {
    return NextResponse.json({ error: auth.reason || 'Unauthorized' }, { status: 401 })
  }

  try {
    const leads = await prisma.contactLead.findMany({
      orderBy: { createdAt: 'desc' },
    })

    const headers = [
      'Lead ID',
      'Name',
      'Email',
      'Services',
      'Currency',
      'Budget Tier',
      'Add-Ons',
      'Timeline',
      'Status',
      'Clerk Verified',
      'Clerk User ID',
      'Submission Date',
      'Project Brief',
    ]

    const rows = leads.map((l) => [
      escapeCsvField(l.id),
      escapeCsvField(l.name),
      escapeCsvField(l.email),
      escapeCsvField(l.services),
      escapeCsvField(l.currency),
      escapeCsvField(l.budgetRange),
      escapeCsvField(l.addOns),
      escapeCsvField(l.timeline),
      escapeCsvField(l.status),
      escapeCsvField(l.isClerkVerified ? 'Yes' : 'No'),
      escapeCsvField(l.clerkUserId || 'None'),
      escapeCsvField(l.createdAt.toISOString()),
      escapeCsvField(l.brief),
    ])

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')

    return new NextResponse(csvContent, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="studio-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    })
  } catch (error: any) {
    console.error('Error generating CSV export:', error)
    return NextResponse.json({ error: 'Failed to export leads' }, { status: 500 })
  }
}
