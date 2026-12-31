/**
 * Opening hours and start times, shared by the calendar and the server.
 * Everything here is in London time, wherever the visitor or the server is.
 * Dates are 'YYYY-MM-DD' and times are 'HH:mm' (24h).
 */

/** By weekday, 24h clock. The text version shown on the site is in src/data.ts. */
export const openingHours: Record<number, { open: number; close: number }> = {
  0: { open: 10, close: 16 }, // Sunday
  1: { open: 9, close: 20 },
  2: { open: 9, close: 20 },
  3: { open: 9, close: 20 },
  4: { open: 9, close: 20 },
  5: { open: 9, close: 20 },
  6: { open: 9, close: 18 }, // Saturday
}

const ZONE = 'Europe/London'

/** A moment as London sees it. The sv-SE locale happens to write dates as 2027-01-06 09:00. */
function inLondon(moment: Date) {
  const [date, time] = moment.toLocaleString('sv-SE', { timeZone: ZONE, dateStyle: 'short', timeStyle: 'short' }).split(' ')
  return { date, time }
}

export const londonToday = (now = new Date()) => inLondon(now).date
export const londonTime = (moment: Date) => inLondon(moment).time

/** The exact moment of a London date and time, allowing for British Summer Time */
export function londonMoment(date: string, time: string) {
  const asIfUtc = new Date(`${date}T${time}:00Z`)
  const shown = inLondon(asIfUtc)
  const offset = new Date(`${shown.date}T${shown.time}:00Z`).getTime() - asIfUtc.getTime()
  return new Date(asIfUtc.getTime() - offset)
}

export function addDays(date: string, days: number) {
  const d = new Date(`${date}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + days)
  return d.toISOString().slice(0, 10)
}

/** A real calendar date, from today to the end of next year (as far as the calendar goes) */
export function isBookableDate(date: unknown, now = new Date()): date is string {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return false
  const parsed = new Date(`${date}T00:00:00Z`)
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) return false
  const today = londonToday(now)
  return date >= today && Number(date.slice(0, 4)) <= Number(today.slice(0, 4)) + 1
}

/** Hourly start times that let the service finish by closing, without the ones that have already passed */
export function possibleTimes(date: string, minutes: number, now = new Date()) {
  const { open, close } = openingHours[new Date(`${date}T00:00:00Z`).getUTCDay()]
  const times: string[] = []
  for (let hour = open; hour + minutes / 60 <= close; hour++) {
    const time = `${String(hour).padStart(2, '0')}:00`
    if (londonMoment(date, time) > now) times.push(time)
  }
  return times
}

/** '13:00' → '1:00 PM', optionally some minutes later */
export function formatTime(time: string, plusMinutes = 0) {
  const [h, m] = time.split(':').map(Number)
  const total = h * 60 + m + plusMinutes
  const hour = Math.floor(total / 60)
  return `${((hour + 11) % 12) + 1}:${String(total % 60).padStart(2, '0')} ${hour < 12 ? 'AM' : 'PM'}`
}
