import { menuSections } from './services.js'
import { addDays, londonMoment, londonToday, possibleTimes } from './slots.js'

const people = ['Amelia Hart', 'Priya Nair', 'Chloe Bennett', 'Zara Ahmed', 'Grace Okafor', 'Mei Lin', 'Sofia Rossi', 'Hannah Clarke']
const statuses = ['confirmed', 'pending', 'confirmed', 'cancelled']

/**
 * Four made-up bookings a day for 7 days, starting today. Each is in a different category, so none overlap.
 * Used by the daily reset, and by the public owner demo, which never touches the database.
 */
export function sampleBookings(now = new Date()) {
  return Array.from({ length: 28 }, (_, i) => {
    const day = Math.floor(i / 4)
    const date = addDays(londonToday(now), day)
    const section = menuSections[(i % 4 + day) % menuSections.length]
    const service = section.items[(i + day) % section.items.length]
    const times = possibleTimes(date, service.minutes, now)
    if (times.length === 0) return null // the salon has closed for today
    const start = londonMoment(date, times[(i * 3 + day) % times.length])
    const name = people[i % people.length]
    return {
      category: section.id,
      service: service.name,
      starts_at: start.toISOString(),
      ends_at: new Date(start.getTime() + service.minutes * 60_000).toISOString(),
      name,
      email: `${name.toLowerCase().replace(' ', '.')}@example.com`,
      phone: `077009001${String(i).padStart(2, '0')}`, // a range reserved for fiction
      status: statuses[i % statuses.length],
    }
  }).filter((b) => b !== null)
}
