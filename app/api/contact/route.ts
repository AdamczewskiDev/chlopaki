import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const contactSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  phone: z.string().optional(),
  subject: z.string(),
  message: z.string(),
})

// Simple in-memory rate limiting (use Redis in production)
const requestCounts = new Map<
  string,
  { count: number; resetTime: number }
>()

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const userData = requestCounts.get(ip)

  if (!userData || now > userData.resetTime) {
    requestCounts.set(ip, { count: 1, resetTime: now + 3600000 }) // 1 hour
    return true
  }

  if (userData.count >= 5) {
    return false
  }

  userData.count++
  return true
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0] ||
      request.headers.get('x-real-ip') ||
      'unknown'

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Too many requests' },
        { status: 429 }
      )
    }

    const body = await request.json()

    // Validate input
    const validatedData = contactSchema.parse(body)

    // TODO: Integrate with email service (Resend, SendGrid, etc.)
    // For now, just log the data
    console.log('Contact form submission:', validatedData)

    // Simulate email sending
    // In production, replace this with actual email service:
    // const resend = new Resend(process.env.RESEND_API_KEY)
    // await resend.emails.send({...})

    return NextResponse.json({
      success: true,
      message: 'Email sent successfully',
    })
  } catch (error) {
    console.error('Contact form error:', error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid form data', details: error.issues },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

