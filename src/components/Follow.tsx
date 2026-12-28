import ellipseQuote from '../assets/ellipse-quote.svg'
import SalonBadge from './SalonBadge'
import SocialIcons from './SocialIcons'
import { socialLinks } from '../data'
import './Follow.css'

export default function Follow() {
  return (
    <section className="follow">
      <div className="stage">
        <div className="follow__badge">
          <SalonBadge ringSrc={ellipseQuote} />
        </div>

        <div className="follow__bar" aria-hidden="true" />

        <div className="follow__content">
          <h2 className="section-title">Follow Us</h2>
          <p className="follow__text">Don’t miss our offers. Follow us for the latest news</p>
          <SocialIcons />
        </div>
      </div>

      <div className="follow__tabs">
        <a className="follow__tab follow__tab--facebook" href={socialLinks.facebook} target="_blank" rel="noreferrer">
          <span>FACEBOOK</span>
        </a>
        <a className="follow__tab follow__tab--instagram" href={socialLinks.instagram} target="_blank" rel="noreferrer">
          <span>INSTAGRAM</span>
        </a>
      </div>
    </section>
  )
}
