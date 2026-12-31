/** Folders starting with _ are not turned into API routes, so these helpers can't be called from outside. */

/** JSON that is never cached, by browsers or by Vercel */
export function json(body: unknown, status = 200, headers: Record<string, string> = {}) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } })
}

/** An error the visitor may see, e.g. throw new HttpError(400, 'Unknown service') */
export class HttpError extends Error {
  readonly status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

/** Wraps a route: expected errors become JSON; anything else is logged and hidden behind a plain 500 */
export function route(handler: (request: Request) => Promise<Response>) {
  return async (request: Request) => {
    try {
      return await handler(request)
    } catch (error) {
      if (error instanceof HttpError) return json({ error: error.message }, error.status)
      console.error(error)
      return json({ error: 'Something went wrong' }, 500)
    }
  }
}

/** Reads a small JSON object from the request */
export async function readBody(request: Request): Promise<Record<string, unknown>> {
  const text = await request.text()
  if (text.length > 5000) throw new HttpError(413, 'Too much data')
  let body: unknown
  try {
    body = JSON.parse(text)
  } catch {
    throw new HttpError(400, 'Expected JSON')
  }
  if (typeof body !== 'object' || body === null || Array.isArray(body)) throw new HttpError(400, 'Expected JSON')
  return body as Record<string, unknown>
}

/** A setting from .env.local or Vercel. Missing ones stop the request, so nothing runs unprotected. */
export function env(name: 'DATABASE_URL' | 'OWNER_PASSWORD' | 'SESSION_SECRET' | 'CRON_SECRET') {
  const value = process.env[name]
  if (!value) throw new Error(`${name} is not set`)
  return value
}
