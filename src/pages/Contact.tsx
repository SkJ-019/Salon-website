import PageHeader from '../components/PageHeader'
import ContactSection from '../components/ContactSection'
import JoinTeam from '../components/JoinTeam'
import Footer from '../components/Footer'
import headerShelf from '../assets/header-shelf.png'

export default function Contact() {
  return (
    <>
      <PageHeader title="Contact Us" titleStyle={{ left: 201, top: 318, transform: 'translateX(-50%)' }}>
        <div className="header-shelf" style={{ left: 837 }}>
          <img src={headerShelf} alt="" />
        </div>
      </PageHeader>
      <main>
        <div style={{ height: 80 }} />
        <ContactSection />
        <JoinTeam tone="white" />
      </main>
      <Footer showBar={false} />
    </>
  )
}
