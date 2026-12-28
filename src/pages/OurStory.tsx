import type { CSSProperties, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Story from '../components/Story'
import Info from '../components/Info'
import Footer from '../components/Footer'
import perfume from '../assets/story-perfume.png'
import perfumeReflection from '../assets/story-perfume-reflection.png'
import products from '../assets/story-products.png'
import leafSmall from '../assets/leaf-small.svg'
import leafBig from '../assets/leaf-big.svg'
import crueltyFree from '../assets/icon-cruelty-free.svg'
import foundation from '../assets/icon-foundation.svg'
import testTubes from '../assets/icon-test-tubes.svg'
import mirror from '../assets/icon-mirror.svg'
import heart from '../assets/icon-heart.svg'
import './OurStory.css'

type Philosophy = {
  title: string
  text: string
  /** centre x and top of title / text, relative to the section (from the Figma frame) */
  titleX: number
  titleTop: number
  textX: number
  textTop: number
  icon: ReactNode
}

const at = (left: number, top: number): CSSProperties => ({ left, top })

const philosophies: Philosophy[] = [
  {
    title: 'Clean Cosmetics',
    text: 'Our formulas are organic, and the vast majority of ingredients are natural.',
    titleX: 253.5,
    titleTop: 338,
    textX: 257.5,
    textTop: 379,
    icon: (
      <>
        <span className="philosophy__leaf-small" style={at(225, 270)}>
          <img src={leafSmall} alt="" />
        </span>
        <img src={leafBig} alt="" style={at(251, 274.2)} />
      </>
    ),
  },
  {
    title: 'Cruelty-Free',
    text: 'Some cosmetics are still tested on animals today. Nothing we use ever is.',
    titleX: 729.5,
    titleTop: 324,
    textX: 733.5,
    textTop: 365,
    icon: <img src={crueltyFree} alt="" style={at(689, 251)} />,
  },
  {
    title: 'Professional Products',
    text: 'Every product we use is professional-grade with proven results. No compromises.',
    titleX: 1177.5,
    titleTop: 340,
    textX: 1181.5,
    textTop: 381,
    icon: <img src={foundation} alt="" style={at(1165.4, 260.7)} />,
  },
  {
    title: 'Non-Toxic Formula',
    text: 'All our nail polishes and other products are non-toxic, because we care about you and our specialists.',
    titleX: 252,
    titleTop: 574,
    textX: 256.5,
    textTop: 615,
    icon: <img src={testTubes} alt="" style={at(225, 498)} />,
  },
  {
    title: 'Personalised Experience',
    text: 'Every guest is our favourite guest, and every visit is tailored to you.',
    titleX: 728.5,
    titleTop: 580,
    textX: 732.5,
    textTop: 621,
    icon: <img src={mirror} alt="" style={at(705, 517)} />,
  },
  {
    title: 'We Love What We Do',
    text: 'Everyone in our studio loves what they do. Come in and feel the difference.',
    titleX: 1178.5,
    titleTop: 586,
    textX: 1182.5,
    textTop: 627,
    icon: <img src={heart} alt="" style={at(1151, 536.2)} />,
  },
]

export default function OurStory() {
  return (
    <>
      <PageHeader
        title="Our Story"
        titleStyle={{ left: 378.5, top: 220, transform: 'translateX(-50%)' }}
        text="We set out to build the beauty studio we always wished existed, and we never settle for second best."
        textStyle={{ left: 384.5, top: 331, width: 471 }}
      >
        <img className="our-story__perfume" src={perfume} alt="" />
        <div className="our-story__reflection">
          <img src={perfumeReflection} alt="" />
        </div>
      </PageHeader>

      <main>
        <section className="philosophy">
          <div className="stage">
            <h2 className="section-title philosophy__title">Philosophy</h2>
            {philosophies.map((item) => (
              <div className="philosophy__item" key={item.title}>
                <div className="philosophy__icon">{item.icon}</div>
                <h3 className="philosophy__name" style={{ left: item.titleX, top: item.titleTop }}>
                  {item.title}
                </h3>
                <p className="philosophy__text" style={{ left: item.textX, top: item.textTop }}>
                  {item.text}
                </p>
              </div>
            ))}
            <Link className="btn btn--filled philosophy__btn" to="/book">
              Book an Appointment
            </Link>
          </div>
        </section>

        <Story variant="page" />

        <section className="products">
          <div className="stage">
            <div className="products__panel" />
            <div className="products__photo">
              <img src={products} alt="Cruelty-free makeup products" />
            </div>
            <h2 className="section-title products__title">Our Products</h2>
            <p className="products__text">
              Every product on our shelves is cruelty-free: never tested on animals, at any stage of
              its development. We only work with brands whose cruelty-free status is checked by
              independent certification bodies, and we favour vegan, refillable and recyclable
              options wherever we can. That way you can feel as good about your routine as you
              look.
            </p>
          </div>
        </section>

        <Info shiftY={-30} />
      </main>
      <Footer showBar={false} />
    </>
  )
}
