import salonArtist from '../assets/salon-artist.png'
import circles from '../assets/circles.svg'
import { Link } from 'react-router-dom'
import './Story.css'

type Props = {
  /** "home" shows a Learn More button; "page" (Our Story page) shows the artist signature */
  variant?: 'home' | 'page'
}

export default function Story({ variant = 'home' }: Props) {
  return (
    <section className={`story story--${variant}`} id="story">
      <div className="stage">
        <div className="story__art" aria-hidden="true">
          <div className="story__art-bg" />
          <div className="story__photo">
            <img src={salonArtist} alt="" />
          </div>
          <div className="story__frame" />
          <img className="story__circles" src={circles} alt="" />
        </div>

        <div className="story__content">
          <h2 className="section-title">Our Story</h2>
          <p className="story__text">
            Atelier Rose began as a two-chair studio in East London with one simple idea: to build
            the best beauty studio we could imagine. Can the best studio make compromises? Our
            answer is always no. We use the finest products, hire the best specialists and look
            after every guest as if they were our only one. That approach helped us grow into a
            team that is passionate about everything we do.
          </p>
          {variant === 'home' ? (
            <Link className="btn btn--outline-dark story__btn" to="/our-story">
              Learn More
            </Link>
          ) : (
            <p className="story__signature">~ Marie, Founder</p>
          )}
        </div>
      </div>
    </section>
  )
}
