import { type NextRequest, NextResponse } from 'next/server'
import { validateKenyanPhone } from '@/lib/validation'
import { rateLimit }          from '@/lib/rateLimit'
import { storageAdapter }     from '@/lib/storage'

export async function POST(req: NextRequest) {
  /* Rate limiting */
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown'
  const { allowed, retryAfter } = rateLimit(ip)
  if (!allowed)
    return NextResponse.json(
      { error: 'Too many requests. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(retryAfter) } },
    )

  /* Parse body */
  const body = await req.json().catch(() => null)
  if (!body || typeof body !== 'object' || Array.isArray(body))
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })

  /* Honeypot — silent success for bots */
  if ((body as Record<string, unknown>).website || (body as Record<string, unknown>).url)
    return NextResponse.json({ success: true })

  const { whatsapp, estate, school, role, consent } = body as Record<string, unknown>

  /* Validate phone */
  if (!whatsapp || typeof whatsapp !== 'string')
    return NextResponse.json({ error: 'WhatsApp number is required.' }, { status: 400 })
  const normalised = validateKenyanPhone(whatsapp)
  if (!normalised)
    return NextResponse.json(
      { error: 'Please enter a valid Kenyan phone number (e.g. 07XX XXX XXX).' },
      { status: 400 },
    )

  /* Consent */
  if (!consent)
    return NextResponse.json({ error: 'Please accept the data consent before joining.' }, { status: 400 })

  /* Sanitise optional fields */
  const safeEstate = typeof estate === 'string' ? estate.trim().slice(0, 100) : ''
  const safeSchool = typeof school === 'string' ? school.trim().slice(0, 100) : ''
  const validRoles = ['parent', 'driver', 'school']
  const safeRole   = validRoles.includes(String(role)) ? String(role) : 'parent'

  /* Persist */
  try {
    await storageAdapter.insert({
      whatsapp:     normalised,
      estate:       safeEstate,
      school:       safeSchool,
      role:         safeRole,
      consent:      true,
      submitted_at: new Date().toISOString(),
    })
    return NextResponse.json({ success: true })
  } catch (err: unknown) {
    if (err instanceof Error && err.message === 'DUPLICATE')
      return NextResponse.json(
        { error: "You're already on the list! We'll be in touch soon." },
        { status: 409 },
      )
    console.error('[/api/waitlist] Insert error:', err)
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}
