import type { CSSProperties } from 'react'
import salonBackground from '../assets/salon-background.png'
import { Link } from 'react-router-dom'
import Nav from './Nav'
import { contactInfo } from '../data'
import './Hero.css'


// Column centres and title offsets measured from the design
const detailPositions = [
  { '--x': '293px', '--title-shift': '-11px' },
  { '--x': '751px', '--title-shift': '-6px' },
  { '--x': '1236.5px', '--title-shift': '-6px' },
].map((v) => v as CSSProperties)

export default function Hero() {
  return (
    <header className="hero" id="top">
      <img className="hero__bg" src={salonBackground} alt="" />
      <div className="hero__overlay" />

      <div className="stage">
        <Nav variant="home" />

        <div className="hero__content">
          <h1 className="hero__title">
            Always Make Room for a{' '}
            <span className="hero__title-accent">Little Beauty</span> in Your Life
          </h1>
          <div className="hero__actions">
            <Link className="btn btn--filled" to="/book">
              Book Appointment
            </Link>
            <Link className="btn btn--outline-pink" to="/services">
              Service Menu
            </Link>
          </div>
        </div>

        <dl className="hero__details">
          {contactInfo.map((item, i) => (
            <div className="hero__detail" key={item.title} style={detailPositions[i]}>
              <dt>{item.title}</dt>
              <dd>
                {item.lines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  )
}
