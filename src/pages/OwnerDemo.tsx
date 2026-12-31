import { useState } from 'react'
import { Link } from 'react-router-dom'
import BookingList, { type Booking } from '../components/BookingList'
import Footer from '../components/Footer'
import { brand } from '../data'
import { sampleBookings } from '../../shared/samples'
import './Owner.css'

/**
 * A public, read-only look at the owner page. The bookings are made up here in the browser:
 * nothing is loaded from the server, so real ones can't be seen or changed from this page.
 */
export default function OwnerDemo() {
  const [bookings] = useState(() =>
    sampleBookings()
      .map((b, i) => ({ ...b, id: String(i) }) as Booking)
      .sort((a, b) => a.starts_at.localeCompare(b.starts_at)),
  )

  return (
    <>
      <header className="owner__header">
        <div className="owner__inner">
          <div className="owner__bar">
            <Link className="owner__logo" to="/">
              {brand.name}
            </Link>
            <Link className="owner__btn owner__btn--link" to="/">
              Back to site
            </Link>
          </div>
          <h1 className="owner__title">Bookings</h1>
        </div>
      </header>

      <main className="owner owner__inner">
        <p className="owner__demo">
          <strong>Read-only demo.</strong> This is what the salon owner sees after logging in. These bookings are made up,
          and the Confirm and Cancel buttons are switched off.
        </p>
        <BookingList bookings={bookings} busy onChange={() => {}} />
      </main>
      <Footer creditOnly />
    </>
  )
}
