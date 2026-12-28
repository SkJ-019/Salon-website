import { Link } from 'react-router-dom'
import ServiceIcon from './ServiceIcon'
import { serviceIcons, serviceOrder, type ServiceId } from './serviceIcons'
import './Services.css'

/** Positions from the home page design: icon/label left edges (page px) and icon offset from row top */
const layout: Record<ServiceId, { iconX: number; labelX: number; offset: number }> = {
  hair: { iconX: 215, labelX: 233, offset: 20 },
  makeup: { iconX: 405, labelX: 419, offset: 0 },
  nails: { iconX: 690, labelX: 634, offset: 29 },
  skincare: { iconX: 935, labelX: 935, offset: 24 },
  facial: { iconX: 1136, labelX: 1146, offset: 22 },
}

export default function Services() {
  return (
    <section className="services" id="services">
      <h2 className="section-title">Service Menu</h2>

      <ul className="services__list">
        {serviceOrder.map((id) => (
          <li className="services__item" key={id}>
            <Link to={`/services#${id}`}>
              <ServiceIcon
                id={id}
                className="services__icon"
                style={{ position: 'absolute', left: layout[id].iconX, top: layout[id].offset }}
              />
              <span className="services__label" style={{ left: layout[id].labelX }}>
                {serviceIcons[id].label}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <p className="services__text">
        From fresh cuts to bridal glam, every treatment is tailored to you. Small pleasures can make your week, not just your day.
      </p>
      <Link className="btn btn--filled" to="/services">
        View Service Menu
      </Link>
    </section>
  )
}
