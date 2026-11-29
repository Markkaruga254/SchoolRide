import { describe, it, expect, vi, beforeEach } from 'vitest'

const { insertMock } = vi.hoisted(() => ({ insertMock: vi.fn() }))
vi.mock('@/lib/storage', () => ({ storageAdapter: { insert: insertMock } }))
vi.mock('@/lib/rateLimit', () => ({ rateLimit: () => ({ allowed: true, retryAfter: 0 }) }))

import { NextRequest } from 'next/server'
import { POST } from '@/app/api/waitlist/route'

function req(body: unknown) {
  return new NextRequest('http://localhost/api/waitlist', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '127.0.0.1' },
    body: JSON.stringify(body),
  })
}

const valid = { whatsapp: '0712345678', estate: 'Nyali', school: 'X', role: 'parent', consent: true }

beforeEach(() => { insertMock.mockReset(); insertMock.mockResolvedValue(undefined) })

describe('POST /api/waitlist', () => {
  it('rejects missing phone', async () => {
    const res = await POST(req({ ...valid, whatsapp: '' }))
    expect(res.status).toBe(400)
  })
  it('rejects invalid Kenyan phone', async () => {
    const res = await POST(req({ ...valid, whatsapp: '12345' }))
    expect(res.status).toBe(400)
  })
  it('rejects missing consent', async () => {
    const res = await POST(req({ ...valid, consent: false }))
    expect(res.status).toBe(400)
  })
  it('rejects invalid role', async () => {
    const res = await POST(req({ ...valid, role: 'admin' }))
    expect(res.status).toBe(400)
  })
  it('silently accepts honeypot', async () => {
    const res = await POST(req({ ...valid, website: 'bot' }))
    expect(res.status).toBe(200)
    expect(insertMock).not.toHaveBeenCalled()
  })
  it('normalises phone and inserts on valid submission', async () => {
    const res = await POST(req(valid))
    expect(res.status).toBe(200)
    expect(insertMock).toHaveBeenCalledWith(
      expect.objectContaining({ whatsapp: '+254712345678', role: 'parent' }),
    )
  })
  it('rejects duplicates politely with 409', async () => {
    insertMock.mockRejectedValue(new Error('DUPLICATE'))
    const res = await POST(req(valid))
    expect(res.status).toBe(409)
  })
})
