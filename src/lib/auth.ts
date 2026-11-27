import { currentUser } from '@clerk/nextjs/server'

export interface AdminAuthResult {
  isAuthorized: boolean
  isAdmin: boolean
  email?: string
  name?: string
  userId?: string
  reason?: string
}

export function getAdminEmails(): string[] {
  const envEmails =
    process.env.ADMIN_EMAILS ||
    'meet.raya26@gmail.com,pmyashaswi@gmail.com,prajwaltraj1ga23ai034@gmail.com'
  return envEmails
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean)
}

export async function verifyAdminAuth(): Promise<AdminAuthResult> {
  const hasClerkKeys = Boolean(
    process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY &&
    process.env.CLERK_SECRET_KEY &&
    process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY.startsWith('pk_')
  )

  // Fallback for development or explicit local bypass without configured Clerk keys
  if (!hasClerkKeys) {
    if (
      process.env.NODE_ENV === 'development' ||
      !process.env.NODE_ENV ||
      process.env.DEV_ADMIN_BYPASS === 'true'
    ) {
      return {
        isAuthorized: true,
        isAdmin: true,
        email: 'prajwaltraj1ga23ai034@gmail.com (Founder Preview)',
        name: 'Prajwal T Raj (Founder Preview)',
        userId: 'dev_founder_preview',
      }
    }
    return {
      isAuthorized: false,
      isAdmin: false,
      reason: 'Clerk authentication keys are not configured.',
    }
  }

  try {
    const user = await currentUser()
    if (!user) {
      return {
        isAuthorized: false,
        isAdmin: false,
        reason: 'Not authenticated. Please sign in to access the founder portal.',
      }
    }

    const adminEmails = getAdminEmails()
    const userEmails = user.emailAddresses.map((e) => e.emailAddress.toLowerCase())
    const matchingEmail = userEmails.find((email) => adminEmails.includes(email))

    if (!matchingEmail) {
      return {
        isAuthorized: false,
        isAdmin: false,
        email: userEmails[0],
        userId: user.id,
        reason: 'Your account is not authorized as a founder/admin.',
      }
    }

    return {
      isAuthorized: true,
      isAdmin: true,
      email: matchingEmail,
      name: `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.username || 'Founder',
      userId: user.id,
    }
  } catch (error) {
    console.error('Error verifying admin auth:', error)
    return {
      isAuthorized: false,
      isAdmin: false,
      reason: 'Authentication error occurred.',
    }
  }
}
