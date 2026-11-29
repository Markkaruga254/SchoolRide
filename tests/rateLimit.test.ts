import { describe, it, expect } from 'vitest'
import { rateLimit } from '@/lib/rateLimit'

describe('rateLimit', () => {
  it('allows up to the limit then blocks', () => {
    const key = `k-${Math.random()}`
    const first = rateLimit(key)
    expect(first.allowed).toBe(true)
    rateLimit(key)
    rateLimit(key)
    const blocked = rateLimit(key)
    expect(blocked.allowed).toBe(false)
    expect(blocked.retryAfter).toBeGreaterThan(0)
  })
  it('tracks keys independently', () => {
    const a = `a-${Math.random()}`
    const b = `b-${Math.random()}`
    rateLimit(a); rateLimit(a); rateLimit(a); rateLimit(a)
    expect(rateLimit(b).allowed).toBe(true)
  })
})
