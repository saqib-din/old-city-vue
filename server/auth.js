// Stateless admin sessions: a token is base64url(payload).hmac(payload) signed with APP_SECRET.
import crypto from 'node:crypto'

const SECRET = process.env.APP_SECRET || ''
const USER = process.env.ADMIN_USER || 'admin'
const PASS = process.env.ADMIN_PASSWORD || ''
const TTL = 12 * 60 * 60 * 1000 // 12 h

export const configured = () => SECRET.length >= 32 && PASS.length >= 10

const b64 = (s) => Buffer.from(s).toString('base64url')
const sign = (s) => crypto.createHmac('sha256', SECRET).update(s).digest('base64url')
function same(a, b) {
  const x = Buffer.from(String(a))
  const y = Buffer.from(String(b))
  return x.length === y.length && crypto.timingSafeEqual(x, y)
}

export function login(user, pass) {
  if (!configured()) return null
  // compare both fields every time so timing does not reveal which one was wrong
  const ok = same(user, USER) & same(pass, PASS)
  if (!ok) return null
  const body = b64(JSON.stringify({ u: USER, exp: Date.now() + TTL }))
  return body + '.' + sign(body)
}

export function verify(token) {
  if (!configured() || !token) return null
  const [body, sig] = String(token).split('.')
  if (!body || !sig || !same(sig, sign(body))) return null
  try {
    const p = JSON.parse(Buffer.from(body, 'base64url').toString())
    return p.exp > Date.now() ? p : null
  } catch {
    return null
  }
}

/** Express middleware: 401 unless a valid bearer token is sent. Sets req.user. */
export function requireAdmin(req, res, next) {
  const h = req.get('authorization') || ''
  const p = verify(h.startsWith('Bearer ') ? h.slice(7) : '')
  if (!p) return res.status(401).json({ error: 'Sign in required' })
  req.user = p.u
  next()
}

/** Simple fixed-window rate limiter keyed by IP. */
export function limiter(max, windowMs) {
  const hits = new Map()
  return (req, res, next) => {
    const now = Date.now()
    const k = req.ip
    const h = hits.get(k)
    if (!h || h.reset < now) hits.set(k, { n: 1, reset: now + windowMs })
    else if (++h.n > max) return res.status(429).json({ error: 'Too many requests, try again later' })
    if (hits.size > 5000) for (const [key, v] of hits) if (v.reset < now) hits.delete(key)
    next()
  }
}
