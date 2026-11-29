const LIMIT  = Number(process.env.RATE_LIMIT_MAX)             || 3
const WINDOW = (Number(process.env.RATE_LIMIT_WINDOW_MINUTES) || 15) * 60_000

interface Rec { count: number; reset: number }
const store = new Map<string, Rec>()

export function rateLimit(key: string): { allowed: boolean; retryAfter: number } {
  const now = Date.now()
  const rec = store.get(key)
  if (!rec || now > rec.reset) {
    store.set(key, { count: 1, reset: now + WINDOW })
    return { allowed: true, retryAfter: 0 }
  }
  if (rec.count >= LIMIT)
    return { allowed: false, retryAfter: Math.ceil((rec.reset - now) / 1000) }
  rec.count++
  return { allowed: true, retryAfter: 0 }
}
