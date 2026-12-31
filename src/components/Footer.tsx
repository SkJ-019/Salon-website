import { Link } from 'react-router-dom'
import ellipseFooter from '../assets/ellipse-footer.svg'
import SalonBadge from './SalonBadge'
import SocialIcons from './SocialIcons'
import { brand } from '../data'
import './Footer.css'

const YEAR = new Date().getFullYear()

const links = [
  { label: 'Home', to: '/' },
  { label: 'Service Menu', to: '/services' },
  { label: 'Book Online', to: '/book' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'View owner demo', to: '/owner-demo' },
]

// The design's CC BY 4.0 licence requires this credit
const credit = (
  <p className="footer__concept">
    Concept project by Sk Jawed Ali · Adapted from a{' '}
    <a href="https://www.figma.com/community/file/1356868603662498455/salon-website" target="_blank" rel="noreferrer">
      design by Faria Siddiqi
    </a>{' '}
    (
    <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">
      CC BY 4.0
    </a>
    )
  </p>
)

type Props = {
  /** the copyright bar only appears on the home page design */
  showBar?: boolean
  /** just the credit line, for the owner page */
  creditOnly?: boolean
}

export default function Footer({ showBar = true, creditOnly = false }: Props) {
  if (creditOnly) return <footer>{credit}</footer>

  return (
    <footer className={showBar ? 'footer' : 'footer footer--plain'}>
      <div className="footer__main">
        {/* ellipse-footer.svg is 235px wide = 285.72 × 0.8225 */}
        <SalonBadge ringSrc={ellipseFooter} scale={0.8225} />

        <ul className="footer__links">
          {links.map((link) => (
            <li key={link.label}>
              <Link to={link.to}>{link.label}</Link>
            </li>
          ))}
        </ul>

        <div className="footer__contact">
          <h3 className="footer__contact-title">Contact Us</h3>
          <p className="footer__contact-text">Follow us for offers, new treatments and the latest news</p>
          <SocialIcons />
        </div>
      </div>

      {showBar && (
        <div className="footer__bar">
          © {YEAR} {brand.name}. All rights reserved.
        </div>
      )}
      {credit}
    </footer>
  )
}
