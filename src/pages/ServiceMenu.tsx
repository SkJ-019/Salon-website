import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import ServiceIcon from '../components/ServiceIcon'
import { serviceIcons, serviceOrder, type ServiceId } from '../components/serviceIcons'
import ContactSection from '../components/ContactSection'
import JoinTeam from '../components/JoinTeam'
import Info from '../components/Info'
import Footer from '../components/Footer'
import { menuSections, type MenuSection } from '../../shared/services'
import './ServiceMenu.css'

/** Sidebar icon/label tops inside a section, measured on the Hair section of the design */
const sidebarSlots: Record<ServiceId, { iconTop: number; labelTop: number }> = {
  hair: { iconTop: 74, labelTop: 175 },
  makeup: { iconTop: 236, labelTop: 355 },
  nails: { iconTop: 417, labelTop: 506 },
  skincare: { iconTop: 566, labelTop: 662 },
  facial: { iconTop: 722, labelTop: 820 },
}

function Sidebar({ active, shiftY = 0 }: { active?: ServiceId; shiftY?: number }) {
  return (
    <nav className="menu-sidebar" aria-label="Service categories" style={{ top: shiftY }}>
      {serviceOrder.map((id) => (
        <a
          key={id}
          href={`#${id}`}
          className={id === active ? 'menu-sidebar__item is-active' : 'menu-sidebar__item'}
          aria-current={id === active ? 'true' : undefined}
        >
          <ServiceIcon
            id={id}
            className="menu-sidebar__icon"
            style={{ position: 'absolute', top: sidebarSlots[id].iconTop }}
          />
          <span className="menu-sidebar__label" style={{ top: sidebarSlots[id].labelTop }}>
            {serviceIcons[id].label}
          </span>
        </a>
      ))}
    </nav>
  )
}

type SectionLook = {
  tone: 'white' | 'blush'
  height: number
  /** small vertical differences between the sections' sidebars in the design */
  sidebarShift: number
}

const looks: Record<ServiceId, SectionLook> = {
  hair: { tone: 'white', height: 932, sidebarShift: 0 },
  makeup: { tone: 'blush', height: 943, sidebarShift: 3 },
  nails: { tone: 'white', height: 925, sidebarShift: -8 },
  skincare: { tone: 'blush', height: 943, sidebarShift: 7 },
  facial: { tone: 'white', height: 977, sidebarShift: 44 },
}

function MenuSectionBlock({ section }: { section: MenuSection }) {
  const look = looks[section.id]
  return (
    <section
      id={section.id}
      className={`menu-section menu-section--${look.tone}`}
      style={{ height: look.height }}
    >
      <div className="stage">
        <Sidebar active={section.id} shiftY={look.sidebarShift} />

        <h2 className="section-title menu-section__title">{section.title}</h2>
        <p className="menu-section__intro">{section.intro}</p>
        <h3 className="menu-section__category">{section.category}</h3>

        <ul className="menu-section__items">
          {section.items.map((item) => (
            <li key={item.name} className="menu-item">
              <div className="menu-item__head">
                <span className="menu-item__name">{item.name}</span>
                <span className="menu-item__price">£{item.price}</span>
              </div>
              <p className="menu-item__desc">{item.description}</p>
            </li>
          ))}
        </ul>

        <Link
          className={`btn menu-section__btn ${look.tone === 'white' ? 'btn--filled' : 'btn--outline-dark'}`}
          to={`/book?service=${section.id}`}
        >
          Book an Appointment
        </Link>
      </div>
    </section>
  )
}

export default function ServiceMenu() {
  const [hair, makeup, nails, skincare, facial] = menuSections
  return (
    <>
      <PageHeader
        title="Service Menu"
        titleStyle={{ left: 461, top: 250, transform: 'translateX(-50%)' }}
        text="We bring out your individual beauty with modern techniques and personal service. Our professional team is ready to give you the best salon experience you’ve ever had."
        textStyle={{ left: 461, top: 366, width: 580 }}
      >
        {/* Brushes photo */}
        <div className="service-menu__header-photo" aria-hidden="true" />
      </PageHeader>

      <main>
        {/* Mobile only: replaces the per-section sidebars */}
        <nav className="menu-chips" aria-label="Service categories">
          {serviceOrder.map((id) => (
            <a key={id} href={`#${id}`} className="menu-chips__item">
              {serviceIcons[id].label}
            </a>
          ))}
        </nav>

        <MenuSectionBlock section={hair} />
        <MenuSectionBlock section={makeup} />
        <MenuSectionBlock section={nails} />
        <MenuSectionBlock section={skincare} />

        {/* Photo band */}
        <section className="menu-band">
          <div className="stage">
            <Sidebar shiftY={-36} />
          </div>
        </section>

        <MenuSectionBlock section={facial} />

        <ContactSection />
        <div style={{ marginTop: -5 }}>
          <JoinTeam tone="blush" />
        </div>
        <Info shiftY={-33} height={439} />
      </main>
      <Footer showBar={false} />
    </>
  )
}
