import { Fragment } from 'react'
import { serviceNames, type ServiceId } from '../../shared/services'
import { formatTime, londonTime } from '../../shared/slots'

export type Booking = {
  id: string
  category: ServiceId
  service: string
  starts_at: string
  ends_at: string
  name: string
  email: string
  phone: string
  status: 'pending' | 'confirmed' | 'cancelled'
}

const dayOf = (moment: string) =>
  new Date(moment).toLocaleDateString('en-GB', {
    timeZone: 'Europe/London',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
const timeOf = (moment: string) => formatTime(londonTime(new Date(moment)))

type Props = {
  bookings: Booking[] // soonest first
  /** true switches the Confirm and Cancel buttons off */
  busy: boolean
  onChange: (booking: Booking, status: 'confirmed' | 'cancelled') => void
}

/** The list on the owner page and its public demo. Styles are in pages/Owner.css. */
export default function BookingList({ bookings, busy, onChange }: Props) {
  return (
    <>
      <p>
        {bookings.filter((b) => b.status === 'pending').length} waiting to be confirmed · {bookings.length} in total
      </p>

      {bookings.length === 0 && <p>No bookings yet.</p>}

      <ul className="owner__list">
        {bookings.map((b, i) => (
          <Fragment key={b.id}>
            {(i === 0 || dayOf(bookings[i - 1].starts_at) !== dayOf(b.starts_at)) && (
              <li className="owner__day">
                <h2>{dayOf(b.starts_at)}</h2>
              </li>
            )}
            <li className={`owner__booking is-${b.status}`}>
              <p className="owner__time">
                {timeOf(b.starts_at)} - {timeOf(b.ends_at)}
              </p>
              <p>
                <strong>{b.service}</strong>
                <span>{serviceNames[b.category] ?? b.category}</span>
              </p>
              <p>
                <strong>{b.name}</strong>
                <span>{b.phone}</span>
                <span>{b.email}</span>
              </p>
              <p className="owner__status">{b.status}</p>
              <div className="owner__actions">
                {b.status === 'pending' && (
                  <button
                    type="button"
                    className="owner__btn owner__btn--main"
                    disabled={busy}
                    onClick={() => onChange(b, 'confirmed')}
                  >
                    Confirm
                  </button>
                )}
                {b.status !== 'cancelled' && (
                  <button
                    type="button"
                    className="owner__btn"
                    disabled={busy}
                    onClick={() => onChange(b, 'cancelled')}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </li>
          </Fragment>
        ))}
      </ul>
    </>
  )
}
