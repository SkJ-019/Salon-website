import mobileIcon from '../assets/icon-mobile.svg'
import clockIcon from '../assets/icon-clock.svg'
import locationIcon from '../assets/icon-location.svg'
import { contactInfo } from '../data'
import './Info.css'

const icons = [
  { src: mobileIcon, gap: 22, fontSize: 15 },
  { src: clockIcon, gap: 16, fontSize: 16 },
  { src: locationIcon, gap: 15, fontSize: 15 },
]

type Props = {
  /** vertical nudge of the three columns, from the design (inner pages sit 30px higher) */
  shiftY?: number
  height?: number
}

export default function Info({ shiftY = 0, height = 480 }: Props) {
  return (
    <section className="info" id="contact" style={{ height }}>
      <div className="info__options" style={{ transform: `translateY(${shiftY}px)` }}>
        {contactInfo.map((item, i) => (
          <div className="info__option" key={item.title} style={{ gap: icons[i].gap }}>
            <img src={icons[i].src} alt="" />
            <div className="info__body">
              <h3 className="info__title">{item.title}</h3>
              <p className="info__lines" style={{ fontSize: icons[i].fontSize }}>
                {item.lines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
