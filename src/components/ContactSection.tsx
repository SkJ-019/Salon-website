import { useState, type FormEvent } from 'react'
import contactPerfume from '../assets/contact-perfume.jpg'
import './ContactSection.css'

/**
 * "Contact Us" photo + form block, shared by the Contact Us and Service Menu pages.
 * There is no backend yet, so submitting only shows a confirmation.
 */
export default function ContactSection() {
  const [sent, setSent] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // Demo site: nothing is sent. Hook up a form service (e.g. Web3Forms) here to receive messages.
    event.currentTarget.reset()
    setSent(true)
  }

  return (
    <section className="contact-section" id="contact-form">
      <div className="stage">
        <div className="contact-section__panel" />
        <img className="contact-section__photo" src={contactPerfume} alt="" />

        <h2 className="section-title contact-section__title">Contact Us</h2>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input className="contact-form__field contact-form__field--name" name="name" placeholder="Name" required />
          <input
            className="contact-form__field contact-form__field--phone"
            name="phone"
            type="tel"
            placeholder="Phone number"
          />
          <input
            className="contact-form__field contact-form__field--email"
            name="email"
            type="email"
            placeholder="Email Address"
            required
          />
          <input className="contact-form__field contact-form__field--subject" name="subject" placeholder="Subject" />
          <textarea
            className="contact-form__field contact-form__field--message"
            name="message"
            placeholder="Message"
            required
          />
          <button className="btn btn--filled contact-form__send" type="submit">
            Send Message
          </button>
          {sent && (
            <p className="contact-form__sent" role="status">
              Thanks! This is a demo site, so your message wasn’t sent anywhere.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
