import { Link } from 'react-router-dom'
import curveBg from '../assets/curve-bg.svg'
import './SeenOn.css'

export default function SeenOn() {
  return (
    <section className="seen-on">
      <div className="stage">
        <img className="seen-on__curve" src={curveBg} alt="" />
        <div className="seen-on__content">
          <h2 className="section-title">As Seen On</h2>
          <blockquote className="seen-on__quote">
            “A place of constant excellence, soul and style”
          </blockquote>
          <Link className="btn btn--outline-dark" to="/our-story">
            Learn More
          </Link>
        </div>
      </div>
    </section>
  )
}
