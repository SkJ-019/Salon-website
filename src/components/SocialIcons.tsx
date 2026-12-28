import facebookIcon from '../assets/icon-facebook.svg'
import instagramIcon from '../assets/icon-instagram.svg'
import { socialLinks } from '../data'

export default function SocialIcons() {
  return (
    <div className="social">
      <a href={socialLinks.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
        <img src={facebookIcon} alt="" />
      </a>
      <a href={socialLinks.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
        <img src={instagramIcon} alt="" />
      </a>
    </div>
  )
}
