import mobileIcon from '../assets/icon-mobile.svg'
import clockIcon from '../assets/icon-clock.svg'
import locationIcon from '../assets/icon-location.svg'
import { contactInfo } from '../data'
import './Info.css'

const icons = [mobileIcon, clockIcon, locationIcon]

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
          <div className="info__option" key={item.title}>
            <img src={icons[i]} alt="" />
            <div className="info__body">
              <h3 className="info__title">{item.title}</h3>
              <p className="info__lines">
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
