import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Footer from '../components/Footer'
import './NotFound.css'

/** Shown for any unknown address. On Vercel it is served from 404.html with a real 404 status. */
export default function NotFound() {
  return (
    <>
      <PageHeader
        title="Page not found"
        titleStyle={{ left: 720, top: 215, transform: 'translateX(-50%)' }}
        text="Sorry, we can’t find that page. It may have moved, or the address may have a typo."
        textStyle={{ left: 720, top: 310, width: 520 }}
      >
        <div className="not-found__actions">
          <Link className="btn btn--outline-dark" to="/">
            Back to Home
          </Link>
          <Link className="btn btn--outline-dark" to="/services">
            Service Menu
          </Link>
        </div>
      </PageHeader>
      <Footer showBar={false} />
    </>
  )
}
