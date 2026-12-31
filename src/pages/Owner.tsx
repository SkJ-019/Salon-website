import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import BookingList, { type Booking } from '../components/BookingList'
import Footer from '../components/Footer'
import { ApiError, api } from '../api'
import { brand } from '../data'
import './Owner.css'

const loadBookings = () => api<{ bookings: Booking[] }>('/api/owner/bookings')

/** The page itself is public but holds nothing private: every booking comes from the API, which checks the login */
export default function Owner() {
  const [view, setView] = useState<'loading' | 'login' | 'error' | Booking[]>('loading')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState<string | null>(null) // 'login', or the id of the booking being changed
  const [message, setMessage] = useState('')

  const showProblem = (error: unknown) => setView(error instanceof ApiError && error.status === 401 ? 'login' : 'error')

  useEffect(() => {
    loadBookings().then((data) => setView(data.bookings), showProblem)
  }, [])

  const reload = () => loadBookings().then((data) => setView(data.bookings), showProblem)

  const logIn = async (event: FormEvent) => {
    event.preventDefault()
    setBusy('login')
    setMessage('')
    try {
      await api('/api/owner/login', { method: 'POST', body: { password } })
      setPassword('')
      await reload()
    } catch (error) {
      setMessage(error instanceof ApiError && error.status === 401 ? 'Wrong password' : 'Couldn’t log in. Please try again.')
    } finally {
      setBusy(null)
    }
  }

  const logOut = async () => {
    try {
      await api('/api/owner/logout', { method: 'POST' })
      setView('login')
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) setView('login')
      else setMessage('Couldn’t log out. Please try again.')
    }
  }

  const change = async (booking: Booking, status: 'confirmed' | 'cancelled') => {
    if (status === 'cancelled' && !window.confirm(`Cancel ${booking.name}’s ${booking.service}? This can’t be undone.`)) return
    setBusy(booking.id)
    setMessage('')
    try {
      await api('/api/owner/bookings', { method: 'PATCH', body: { id: booking.id, status } })
    } catch (error) {
      setMessage(error instanceof ApiError && error.status === 409 ? error.message : 'Couldn’t save that change. Please try again.')
    }
    await reload()
    setBusy(null)
  }

  return (
    <>
      <header className="owner__header">
        <div className="owner__inner">
          <div className="owner__bar">
            <Link className="owner__logo" to="/">
              {brand.name}
            </Link>
            {Array.isArray(view) && (
              <button type="button" className="owner__btn" onClick={logOut}>
                Log out
              </button>
            )}
          </div>
          <h1 className="owner__title">Bookings</h1>
        </div>
      </header>

      <main className="owner owner__inner">
        {message && (
          <p className="owner__message" role="alert">
            {message}
          </p>
        )}

        {view === 'loading' && <p role="status">Loading…</p>}

        {view === 'error' && (
          <p role="alert">
            We couldn’t load the bookings.{' '}
            <button type="button" className="owner__btn" onClick={reload}>
              Try again
            </button>
          </p>
        )}

        {view === 'login' && (
          <form className="owner__login" onSubmit={logIn}>
            <label htmlFor="owner-password">Owner password</label>
            <input
              id="owner-password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit" className="btn btn--filled" disabled={busy === 'login'}>
              {busy === 'login' ? 'Logging in…' : 'Log in'}
            </button>
          </form>
        )}

        {Array.isArray(view) && <BookingList bookings={view} busy={busy !== null} onChange={change} />}
      </main>
      <Footer creditOnly />
    </>
  )
}
