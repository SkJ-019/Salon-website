import { Fragment, useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import { ApiError, api } from '../api'
import { brand } from '../data'
import { serviceNames, type ServiceId } from '../../shared/services'
import { formatTime, londonTime } from '../../shared/slots'
import './Owner.css'

type Booking = {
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

        {Array.isArray(view) && (
          <>
            <p>
              {view.filter((b) => b.status === 'pending').length} waiting to be confirmed · {view.length} in total
            </p>

            {view.length === 0 && <p>No bookings yet.</p>}

            <ul className="owner__list">
              {view.map((b, i) => (
                <Fragment key={b.id}>
                  {(i === 0 || dayOf(view[i - 1].starts_at) !== dayOf(b.starts_at)) && (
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
                          disabled={busy !== null}
                          onClick={() => change(b, 'confirmed')}
                        >
                          Confirm
                        </button>
                      )}
                      {b.status !== 'cancelled' && (
                        <button
                          type="button"
                          className="owner__btn"
                          disabled={busy !== null}
                          onClick={() => change(b, 'cancelled')}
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
        )}
      </main>
      <Footer creditOnly />
    </>
  )
}
