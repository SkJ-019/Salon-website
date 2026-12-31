import { findService } from '../shared/services.js'
import { addDays, isBookableDate, londonMoment, possibleTimes } from '../shared/slots.js'
import { connect } from './_lib/db.js'
import { HttpError, json, route } from './_lib/http.js'

/** GET /api/slots?service=Layered Cut&date=2027-01-06 → { slots: ['09:00', '11:00'] } (London time) */
export const GET = route(async (request) => {
  const query = new URL(request.url).searchParams
  const service = findService(query.get('service'))
  const date = query.get('date')
  if (!service) throw new HttpError(400, 'Unknown service')
  if (!isBookableDate(date)) throw new HttpError(400, 'Choose a date from today onwards')

  // Only the times are read, so customer details can't leak from here
  const sql = connect()
  const booked = await sql`
    select starts_at, ends_at from bookings
    where category = ${service.category}
      and status <> 'cancelled'
      and starts_at < ${londonMoment(addDays(date, 1), '00:00').toISOString()}
      and ends_at > ${londonMoment(date, '00:00').toISOString()}`

  const slots = possibleTimes(date, service.minutes).filter((time) => {
    const start = londonMoment(date, time).getTime()
    const end = start + service.minutes * 60_000
    return !booked.some((b) => start < new Date(b.ends_at).getTime() && end > new Date(b.starts_at).getTime())
  })
  return json({ slots })
})
