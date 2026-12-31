import { createHmac, timingSafeEqual } from 'node:crypto'
import { HttpError, env } from './http.js'

const COOKIE = 'owner_session'
const HOURS = 8

const sign = (text: string) => createHmac('sha256', env('SESSION_SECRET')).update(text).digest('hex')

/** Compares two secrets in constant time, so the response time gives no hints about them */
export function sameSecret(a: string, b: string) {
  const hash = (text: string) => createHmac('sha256', 'compare').update(text).digest()
  return timingSafeEqual(hash(a), hash(b))
}

// The password is part of what's signed, so changing it logs everyone out
const signatureFor = (expires: string) => sign(`owner|${expires}|${env('OWNER_PASSWORD')}`)

// HttpOnly: page scripts can't read it. Strict: other sites can't make the browser send it.
const cookie = (value: string, maxAge: number) =>
  `${COOKIE}=${value}; Path=/api/owner; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${process.env.VERCEL ? '; Secure' : ''}`

/** The cookie holds an expiry time and a signature that only the server can make */
export function sessionCookie() {
  const expires = String(Date.now() + HOURS * 3600_000)
  return cookie(`${expires}.${signatureFor(expires)}`, HOURS * 3600)
}

export const clearedCookie = () => cookie('', 0)

/** Call first in every owner route: stops with a 401 unless the cookie is genuine and still valid */
export function requireOwner(request: Request) {
  const header = request.headers.get('cookie') ?? ''
  const value = header.split(/; */).find((c) => c.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1) ?? ''
  const [expires, signature] = value.split('.')
  const genuine = sameSecret(signature ?? '', signatureFor(expires ?? ''))
  if (!genuine || !(Number(expires) > Date.now())) throw new HttpError(401, 'Please log in')
}
