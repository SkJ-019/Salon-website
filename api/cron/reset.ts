import { sameSecret } from '../_lib/auth.js'
import { connect } from '../_lib/db.js'
import { HttpError, env, json, route } from '../_lib/http.js'
import { sampleBookings } from '../../shared/samples.js'

/** GET /api/cron/reset, called daily by Vercel (see vercel.json), which sends CRON_SECRET by itself */
export const GET = route(async (request) => {
  if (!sameSecret(request.headers.get('authorization') ?? '', `Bearer ${env('CRON_SECRET')}`)) {
    throw new HttpError(401, 'Not allowed')
  }
  const samples = sampleBookings()
  const sql = connect()
  // A transaction: either all of it happens or none, so a failure can't leave the table empty.
  // The lock makes any booking sent at this exact moment wait until the reset is done.
  await sql.transaction([
    sql`lock table bookings in share row exclusive mode`,
    sql`delete from bookings`,
    sql`
      insert into bookings (category, service, starts_at, ends_at, name, email, phone, status)
      select category, service, starts_at, ends_at, name, email, phone, status
      from jsonb_to_recordset(${JSON.stringify(samples)}::jsonb) as s(
        category text, service text, starts_at timestamptz, ends_at timestamptz,
        name text, email text, phone text, status text)`,
  ])
  return json({ added: samples.length })
})
