import { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Footer from '../components/Footer'
import headerShelf from '../assets/header-shelf.png'
import { bookingCategories, type MenuItem } from '../menuData'
import { openingHours } from '../data'
import { PHONE_ERROR, formatPhone, isUkPhone, limitPhone } from '../phone'
import './Book.css'

type Step = 'service' | 'date' | 'time' | 'info' | 'done'
const order: Step[] = ['service', 'date', 'time', 'info', 'done']

const sidebarSteps = [
  { label: 'Service Selection', steps: ['service'] as Step[] },
  { label: 'Date & Time', steps: ['date', 'time'] as Step[] },
  { label: 'Your Information', steps: ['info'] as Step[] },
]

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]
const WEEKDAYS = ['Mon', 'Tues', 'Wed', 'Thurs', 'Fri', 'Sat', 'Sun']

/** Hourly start times that let the service finish by closing; on today, only those that haven't started */
function slotsFor(day: Date, now: Date, minutes: number) {
  const { close } = openingHours[day.getDay()]
  const isToday = startOfDay(now).getTime() === day.getTime()
  const open = isToday ? Math.max(openingHours[day.getDay()].open, now.getHours() + 1) : openingHours[day.getDay()].open
  const count = Math.max(0, Math.floor(close - minutes / 60) - open + 1)
  const fmt = (mins: number) => {
    const h = Math.floor(mins / 60)
    return `${((h + 11) % 12) + 1}:${String(mins % 60).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`
  }
  return Array.from({ length: count }, (_, i) => `${fmt((open + i) * 60)} - ${fmt((open + i) * 60 + minutes)}`)
}

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate())

/** 6 rows × 7 days, Monday first, including the neighbouring months' days */
function monthGrid(year: number, month: number) {
  const first = new Date(year, month, 1)
  const offset = (first.getDay() + 6) % 7 // Monday = 0
  return Array.from({ length: 42 }, (_, i) => new Date(year, month, 1 - offset + i))
}

function Chevron({ className }: { className?: string }) {
  return (
    <svg className={className} width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden="true">
      <path d="M1 1.5 6 6.5 11 1.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Book() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [now] = useState(() => new Date())
  const today = startOfDay(now)

  const [step, setStep] = useState<Step>('service')
  const [categoryId, setCategoryId] = useState<string | null>(
    bookingCategories.some((c) => c.id === params.get('service')) ? params.get('service') : null,
  )
  const [serviceName, setServiceName] = useState<string | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [viewYear, setViewYear] = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth())
  const [date, setDate] = useState<Date | null>(null)
  const [time, setTime] = useState<string | null>(null)
  const [info, setInfo] = useState({ name: '', email: '', phone: '' })
  // Fields the visitor has left, so errors don't appear while they're still typing
  const [touched, setTouched] = useState({ email: false, phone: false })

  const selectRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!menuOpen) return
    const close = (e: MouseEvent) => {
      if (!selectRef.current?.contains(e.target as Node)) setMenuOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [menuOpen])

  const category = bookingCategories.find((c) => c.id === categoryId)
  const service = category?.items.find((i) => i.name === serviceName)
  const slots = (day: Date) => (service ? slotsFor(day, now, service.minutes) : [])

  // Another service can have a different length, so the chosen time (and maybe day) may no longer fit
  const chooseService = (item: MenuItem) => {
    if (item.name === serviceName) return
    setServiceName(item.name)
    setTime(null)
    if (date && slotsFor(date, now, item.minutes).length === 0) setDate(null)
  }
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(info.email.trim())
  const phoneOk = isUkPhone(info.phone)
  const emailError = touched.email && info.email !== '' && !emailOk
  const phoneError = touched.phone && info.phone !== '' && !phoneOk
  const stepIndex = order.indexOf(step)
  const canContinue =
    (step === 'service' && !!service) ||
    (step === 'date' && !!date) ||
    (step === 'time' && !!time) ||
    (step === 'info' && info.name.trim() !== '' && emailOk && phoneOk)

  const next = () => {
    if (!canContinue) return
    // Demo site: no booking is stored. A real site would send it to a booking backend here.
    setStep(order[stepIndex + 1])
  }
  const back = () => setStep(order[stepIndex - 1])

  const years = [today.getFullYear(), today.getFullYear() + 1]

  return (
    <>
      <PageHeader title="Book Appointment" titleStyle={{ left: 94, top: 309 }}>
        <div className="header-shelf" style={{ left: 856 }}>
          <img src={headerShelf} alt="" />
        </div>
      </PageHeader>

      <main className="booking">
        <div className="stage">
          <div className="booking__card">
            <aside className="booking__steps">
              {sidebarSteps.map((s, i) => {
                const firstIndex = order.indexOf(s.steps[0])
                const active = s.steps.includes(step)
                const reachable = step !== 'done' && firstIndex < stepIndex
                return (
                  <button
                    key={s.label}
                    type="button"
                    className={active ? 'booking__step is-active' : 'booking__step'}
                    style={{ top: 94 + i * 116 }}
                    disabled={!reachable}
                    onClick={() => setStep(s.steps[0])}
                    aria-current={active ? 'step' : undefined}
                  >
                    {s.label}
                  </button>
                )
              })}
            </aside>

            <div className="booking__body">
              {step === 'service' && (
                <div className="booking__service">
                  <label className="booking__label" id="category-label">
                    Category <span className="booking__required">*</span>
                  </label>
                  <div className="booking__select-wrap" ref={selectRef}>
                    <button
                      type="button"
                      className="booking__select"
                      aria-haspopup="listbox"
                      aria-expanded={menuOpen}
                      aria-labelledby="category-label category-value"
                      onClick={() => setMenuOpen((o) => !o)}
                    >
                      <span id="category-value" className={category ? '' : 'booking__placeholder'}>
                        {category ? category.name : 'Select Category'}
                      </span>
                      <Chevron className="booking__chevron" />
                    </button>
                    {menuOpen && (
                      <div className="booking__menu" role="listbox" aria-labelledby="category-label">
                        {bookingCategories.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            role="option"
                            aria-selected={c.id === categoryId}
                            className="booking__option"
                            onClick={() => {
                              if (c.id !== categoryId) {
                                setCategoryId(c.id)
                                setServiceName(null)
                              }
                              setMenuOpen(false)
                            }}
                          >
                            <span>{c.name}</span>
                            <span>from £{c.price}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {category && (
                    <>
                      <p className="booking__label booking__label--services" id="service-label">
                        Service <span className="booking__required">*</span>
                      </p>
                      <div className="booking__services" role="radiogroup" aria-labelledby="service-label">
                        {category.items.map((item) => (
                          <label key={item.name} className="booking__service-option">
                            <input
                              type="radio"
                              name="service"
                              checked={item.name === serviceName}
                              onChange={() => chooseService(item)}
                            />
                            <span className="booking__service-name">{item.name}</span>
                            <span className="booking__service-time">{item.minutes} min</span>
                            <span className="booking__service-price">£{item.price}</span>
                          </label>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}

              {step === 'date' && (
                <div className="booking__date">
                  <p className="booking__label">
                    Date &amp; Time <span className="booking__required">*</span>
                  </p>
                  <div className="booking__picker booking__picker--month">
                    <select value={viewMonth} onChange={(e) => setViewMonth(Number(e.target.value))} aria-label="Month">
                      {MONTHS.map((m, i) => (
                        <option key={m} value={i}>
                          {m}
                        </option>
                      ))}
                    </select>
                    <Chevron className="booking__chevron" />
                  </div>
                  <div className="booking__picker booking__picker--year">
                    <select value={viewYear} onChange={(e) => setViewYear(Number(e.target.value))} aria-label="Year">
                      {years.map((y) => (
                        <option key={y} value={y}>
                          {y}
                        </option>
                      ))}
                    </select>
                    <Chevron className="booking__chevron" />
                  </div>

                  <div className="calendar" role="grid" aria-label={`${MONTHS[viewMonth]} ${viewYear}`}>
                    {WEEKDAYS.map((d) => (
                      <span key={d} className="calendar__weekday" role="columnheader">
                        {d}
                      </span>
                    ))}
                    {monthGrid(viewYear, viewMonth).map((d) => {
                      const outside = d.getMonth() !== viewMonth
                      const past = d < today || slots(d).length === 0 // closed or no times left
                      const selected = date?.getTime() === d.getTime()
                      const cls = [
                        'calendar__day',
                        outside && 'is-outside',
                        selected && 'is-selected',
                      ]
                        .filter(Boolean)
                        .join(' ')
                      return (
                        <button
                          key={d.toISOString()}
                          type="button"
                          className={cls}
                          disabled={past}
                          aria-pressed={selected}
                          onClick={() => {
                            setDate(d)
                            setTime(null)
                            if (outside) {
                              setViewMonth(d.getMonth())
                              setViewYear(d.getFullYear())
                            }
                          }}
                        >
                          {d.getDate()}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              {step === 'time' && (
                <div className="booking__time">
                  <p className="booking__label">
                    Date &amp; Time <span className="booking__required">*</span>
                  </p>
                  <div className={date && slots(date).length > 10 ? 'booking__slots booking__slots--dense' : 'booking__slots'}>
                    {date && slots(date).map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        className={slot === time ? 'booking__slot is-selected' : 'booking__slot'}
                        aria-pressed={slot === time}
                        onClick={() => setTime(slot)}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 'info' && (
                <div className="booking__info">
                  <p className="booking__label">
                    Your Information <span className="booking__required">*</span>
                  </p>
                  <input
                    className="booking__field booking__field--name"
                    placeholder="Name"
                    value={info.name}
                    onChange={(e) => setInfo({ ...info, name: e.target.value })}
                    autoComplete="name"
                  />
                  <div className="booking__field-wrap">
                    <input
                      className="booking__field"
                      type="email"
                      placeholder="Email Address"
                      value={info.email}
                      onChange={(e) => setInfo({ ...info, email: e.target.value })}
                      onBlur={() => setTouched({ ...touched, email: true })}
                      autoComplete="email"
                      aria-invalid={emailError}
                      aria-describedby={emailError ? 'email-error' : undefined}
                    />
                    {emailError && (
                      <p className="booking__error" id="email-error" role="alert">
                        Enter an email address, like name@example.com
                      </p>
                    )}
                  </div>
                  <div className="booking__field-wrap">
                    <input
                      className="booking__field"
                      type="tel"
                      placeholder="Phone Number"
                      value={info.phone}
                      onChange={(e) => setInfo({ ...info, phone: limitPhone(e.target.value) })}
                      onBlur={() => {
                        setInfo({ ...info, phone: formatPhone(info.phone) })
                        setTouched({ ...touched, phone: true })
                      }}
                      autoComplete="tel"
                      aria-invalid={phoneError}
                      aria-describedby={phoneError ? 'phone-error' : undefined}
                    />
                    {phoneError && (
                      <p className="booking__error" id="phone-error" role="alert">
                        {PHONE_ERROR}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {step === 'done' && (
                <div className="booking__done" role="status">
                  <svg className="booking__check" width="141" height="137" viewBox="0 0 141 137" aria-hidden="true">
                    <circle cx="61" cy="75" r="61" fill="var(--color-taupe)" />
                    <polyline points="18,77 51,122 139,1" fill="none" stroke="#000" strokeWidth="4.5" strokeLinejoin="round" />
                  </svg>
                  <h2 className="booking__done-title">YOUR APPOINTMENT HAS BEEN BOOKED</h2>
                  <p className="booking__done-text">
                    {service?.name} on {date?.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}, {time?.split(' - ')[0]}.
                    <br />
                    {service?.minutes} min, £{service?.price}.
                    <br />
                    Please arrive five minutes early. See you soon!
                  </p>
                  <p className="booking__demo-note">This is a demo site, so no real booking was made.</p>
                </div>
              )}
            </div>

            <div className="booking__footer">
              {service && step !== 'done' && (
                <div className="booking__summary" role="group" aria-label="Your booking so far">
                  <p className="booking__summary-service">
                    {service.name} · £{service.price}
                  </p>
                  <p>
                    {[
                      `${service.minutes} min`,
                      date?.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }),
                      time?.split(' - ')[0],
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                </div>
              )}
              {step !== 'service' && step !== 'done' && (
                <button type="button" className="booking__btn booking__btn--back" onClick={back}>
                  Back
                </button>
              )}
              {step === 'done' ? (
                <button type="button" className="booking__btn" onClick={() => navigate('/')}>
                  Finish
                </button>
              ) : (
                <button type="button" className="booking__btn" onClick={next} disabled={!canContinue}>
                  {step === 'info' ? 'Confirm booking' : 'Continue'}
                </button>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer showBar={false} />
    </>
  )
}
