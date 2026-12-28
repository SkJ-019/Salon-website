import instagramBg from '../assets/instagram-bg.png'
import pic01 from '../assets/instagram-pic01.jpg'
import pic02 from '../assets/instagram-pic02.jpg'
import pic02b from '../assets/instagram-pic02b.jpg'
import pic03 from '../assets/instagram-pic03.jpg'
import pic04 from '../assets/instagram-pic04.jpg'
import { brand, socialLinks } from '../data'
import './Instagram.css'

export default function Instagram() {
  return (
    <section className="instagram">
      <img className="instagram__bg" src={instagramBg} alt="" />
      <div className="stage">
        <div className="instagram__panel">
          <h2 className="section-title instagram__title">INSTAGRAM</h2>

          <div className="instagram__grid">
            <img className="instagram__pic" src={pic01} alt="Makeup artist at work" width={650} height={524} />

            <div className="instagram__col instagram__col--mid">
              <img className="instagram__pic" src={pic02b} alt="Hair styling" width={267} height={351} />
              <img className="instagram__pic" src={pic04} alt="Salon plants" width={267} height={144} />
            </div>

            <div className="instagram__col instagram__col--right">
              <img
                className="instagram__pic instagram__pic--flipped"
                src={pic03}
                alt="Nail treatment"
                width={337}
                height={288}
              />
              <img className="instagram__pic" src={pic02} alt="Flower arrangement" width={337} height={221} />
            </div>
          </div>

          <a className="instagram__follow" href={socialLinks.instagram} target="_blank" rel="noreferrer">
            <span className="instagram__follow-caps">Follow us </span>on Instagram {brand.instagramHandle}
          </a>
        </div>
      </div>
    </section>
  )
}
