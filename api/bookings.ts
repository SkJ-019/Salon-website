import { checkDetails } from '../shared/details.js'
import { findService } from '../shared/services.js'
import { isBookableDate, londonMoment, possibleTimes } from '../shared/slots.js'
import { connect, isOverlap } from './_lib/db.js'
import { HttpError, json, readBody, route } from './_lib/http.js'

/** POST /api/bookings { service, date, time, name, email, phone } → 201, or 409 if the slot has gone */
export const POST = route(async (request) => {
  const body = await readBody(request)

  // The browser only names the service. Category and duration come from our own list.
  const service = findService(body.service)
  if (!service) throw new HttpError(400, 'Unknown service')
  if (!isBookableDate(body.date)) throw new HttpError(400, 'Choose a date from today onwards')
  const details = checkDetails(body)
  if (!details) throw new HttpError(400, 'Check your name, email and phone number')

  const { date, time } = body
  // Outside opening hours, or passed while the form was being filled in
  if (typeof time !== 'string' || !possibleTimes(date, service.minutes).includes(time)) {
    throw new HttpError(409, 'That time isn’t available')
  }
  const start = londonMoment(date, time)
  const end = new Date(start.getTime() + service.minutes * 60_000)

  const sql = connect()
  try {
    await sql`
      insert into bookings (category, service, starts_at, ends_at, name, email, phone, status)
      values (${service.category}, ${service.name}, ${start.toISOString()}, ${end.toISOString()},
              ${details.name}, ${details.email}, ${details.phone}, 'pending')`
  } catch (error) {
    // Two people can both see a free slot. The database lets only the first one have it.
    if (isOverlap(error)) throw new HttpError(409, 'That slot was just taken')
    throw error
  }
  return json({ status: 'pending' }, 201)
})
