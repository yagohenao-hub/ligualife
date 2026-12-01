import type { NextApiRequest } from 'next'

const buckets = new Map<string, { count: number; resetAt: number }>()

export function checkRateLimit(
  req: NextApiRequest,
  keyPrefix: string,
  limit = 20,
  windowMs = 60_000
): { allowed: boolean; remaining: number } {
  const forwarded = req.headers['x-forwarded-for']
  const ip = Array.isArray(forwarded)
    ? forwarded[0]
    : (forwarded || req.socket.remoteAddress || 'unknown').split(',')[0].trim()

  const key = `${keyPrefix}:${ip}`
  const now = Date.now()
  const entry = buckets.get(key)

  if (!entry || entry.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs })
    return { allowed: true, remaining: limit - 1 }
  }

  if (entry.count >= limit) {
    return { allowed: false, remaining: 0 }
  }

  entry.count += 1
  return { allowed: true, remaining: Math.max(0, limit - entry.count) }
}
