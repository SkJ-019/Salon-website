import Hero from '../components/Hero'
import Services from '../components/Services'
import Story from '../components/Story'
import SeenOn from '../components/SeenOn'
import Follow from '../components/Follow'
import Instagram from '../components/Instagram'
import Info from '../components/Info'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Services />
        <Story />
        <SeenOn />
        <Follow />
        <Instagram />
        <Info />
      </main>
      <Footer />
    </>
  )
}
