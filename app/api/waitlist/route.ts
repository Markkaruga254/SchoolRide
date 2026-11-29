import { type NextRequest, NextResponse } from 'next/server'
import { validateKenyanPhone } from '@/lib/validation'
import { rateLimit } from '@/lib/rateLimit'
import { storageAdapter } from '@/lib/storage'

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown'
  const { allowed, retryAfter } = rateLimit(ip)
  if (!allowed) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(retryAfter) } },
    )
  }

  const body: unknown = await req.json().catch(() => null)
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  const data = body as Record<string, unknown>
  if (data.website || data.url) return NextResponse.json({ success: true })

  if (typeof data.whatsapp !== 'string' || !data.whatsapp.trim()) {
    return NextResponse.json({ error: 'WhatsApp number is required.' }, { status: 400 })
  }

  const whatsapp = validateKenyanPhone(data.whatsapp)
  if (!whatsapp) {
    return NextResponse.json(
      { error: 'Please enter a valid Kenyan phone number (e.g. 07XX XXX XXX).' },
      { status: 400 },
    )
  }

  if (data.consent !== true) {
    return NextResponse.json(
      { error: 'Please accept the data consent before joining.' },
      { status: 400 },
    )
  }

  const roles = ['parent', 'driver', 'school'] as const
  if (typeof data.role !== 'string' || !roles.includes(data.role as (typeof roles)[number])) {
    return NextResponse.json({ error: 'Please choose a valid role.' }, { status: 400 })
  }

  const estate = typeof data.estate === 'string' ? data.estate.trim().slice(0, 100) : ''
  const school = typeof data.school === 'string' ? data.school.trim().slice(0, 100) : ''

  try {
    await storageAdapter.insert({ whatsapp, estate, school, role: data.role })
    return NextResponse.json({ success: true })
  } catch (err: unknown) {
    if (err instanceof Error && err.message === 'DUPLICATE') {
      return NextResponse.json(
        { error: "You're already on the list! We'll be in touch soon." },
        { status: 409 },
      )
    }
    console.error('[/api/waitlist] Insert error:', err)
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}
