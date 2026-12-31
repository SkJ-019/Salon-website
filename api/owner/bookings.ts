import { requireOwner } from '../_lib/auth.js'
import { connect } from '../_lib/db.js'
import { HttpError, json, readBody, route } from '../_lib/http.js'

/** GET /api/owner/bookings → every booking, soonest first */
export const GET = route(async (request) => {
  requireOwner(request)
  const sql = connect()
  const bookings = await sql`
    select id, category, service, starts_at, ends_at, name, email, phone, status
    from bookings order by starts_at, id limit 500`
  return json({ bookings })
})

/** PATCH /api/owner/bookings { id, status: 'confirmed' | 'cancelled' } */
export const PATCH = route(async (request) => {
  requireOwner(request)
  const { id, status } = await readBody(request)
  if (!/^\d{1,15}$/.test(String(id))) throw new HttpError(400, 'Unknown booking')
  if (status !== 'confirmed' && status !== 'cancelled') throw new HttpError(400, 'Unknown status')

  // Pending can be confirmed; pending or confirmed can be cancelled. Cancelled is final, as its slot is free again.
  const sql = connect()
  const updated = await sql`
    update bookings set status = ${status}
    where id = ${String(id)}
      and (status = 'pending' or (status = 'confirmed' and ${status} = 'cancelled'))
    returning id`
  if (updated.length === 0) throw new HttpError(409, 'That booking has already changed')
  return json({ ok: true })
})
