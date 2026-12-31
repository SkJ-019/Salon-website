import { sameSecret, sessionCookie } from '../_lib/auth.js'
import { HttpError, env, json, readBody, route } from '../_lib/http.js'

/** POST /api/owner/login { password } → sets the login cookie. The one owner route that needs no login. */
export const POST = route(async (request) => {
  const { password } = await readBody(request)
  if (typeof password !== 'string' || !sameSecret(password, env('OWNER_PASSWORD'))) {
    throw new HttpError(401, 'Wrong password')
  }
  return json({ ok: true }, 200, { 'Set-Cookie': sessionCookie() })
})
