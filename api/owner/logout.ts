import { clearedCookie, requireOwner } from '../_lib/auth.js'
import { json, route } from '../_lib/http.js'

/** POST /api/owner/logout → removes the login cookie */
export const POST = route(async (request) => {
  requireOwner(request)
  return json({ ok: true }, 200, { 'Set-Cookie': clearedCookie() })
})
