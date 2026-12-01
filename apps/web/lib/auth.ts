import crypto from 'crypto'
import type { NextApiRequest, NextApiResponse } from 'next'

export interface SessionPayload {
  sub: string
  role: 'student' | 'teacher' | 'admin'
  exp: number
}

const SESSION_COOKIE = 'll_session'

function getSecret(): string {
  return process.env.SESSION_SECRET || process.env.ADMIN_TOKEN || 'lingualife-dev-secret-change-in-prod'
}

export function signSessionToken(payload: Omit<SessionPayload, 'exp'>, ttlSeconds = 60 * 60 * 24 * 14): string {
  const full: SessionPayload = {
    ...payload,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  }
  const encoded = Buffer.from(JSON.stringify(full)).toString('base64url')
  const sig = crypto.createHmac('sha256', getSecret()).update(encoded).digest('base64url')
  return `${encoded}.${sig}`
}

export function verifySessionToken(token?: string | null): SessionPayload | null {
  if (!token || !token.includes('.')) return null
  const [encoded, sig] = token.split('.')
  if (!encoded || !sig) return null
  const expected = crypto.createHmac('sha256', getSecret()).update(encoded).digest('base64url')
  const a = Buffer.from(sig)
  const b = Buffer.from(expected)
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null
  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as SessionPayload
    if (!parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) return null
    return parsed
  } catch {
    return null
  }
}

export function setSessionCookie(res: NextApiResponse, payload: Omit<SessionPayload, 'exp'>): void {
  const token = signSessionToken(payload)
  const isProd = process.env.NODE_ENV === 'production'
  res.setHeader(
    'Set-Cookie',
    `${SESSION_COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${60 * 60 * 24 * 14}${isProd ? '; Secure' : ''}`
  )
}

export function getSessionFromRequest(req: NextApiRequest): SessionPayload | null {
  const cookieHeader = req.headers.cookie || ''
  const match = cookieHeader
    .split(';')
    .map((p) => p.trim())
    .find((p) => p.startsWith(`${SESSION_COOKIE}=`))
  if (!match) return null
  const rawToken = match.slice(SESSION_COOKIE.length + 1)
  return verifySessionToken(rawToken)
}
