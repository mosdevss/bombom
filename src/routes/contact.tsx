import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/contact')({ component: Contact })

const contactDetails = [
  { label: 'Email', value: 'info@example.com', href: 'mailto:info@example.com' },
  { label: 'Phone', value: '+1 (555) 000-0000', href: 'tel:+15550000000' },
  { label: 'Office', value: '123 Main Street, Suite 100, Anytown, USA' },
]

const businessHours = [
  { days: 'Monday – Friday', hours: '9:00 AM – 5:00 PM' },
  { days: 'Saturday', hours: 'By appointment' },
  { days: 'Sunday', hours: 'Closed' },
]

function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    event.currentTarget.reset()
    setSubmitted(true)
  }

  return (
    <main>
      <h1>Contact</h1>
      <p className="contact-intro">
        Have a project in mind or just want to say hello? Send us a message and
        we'll get back to you within one business day.
      </p>

      <div className="contact-layout">
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input type="text" name="name" placeholder="Jane Doe" required />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              placeholder="jane@example.com"
              required
            />
          </label>
          <label>
            Subject
            <input
              type="text"
              name="subject"
              placeholder="What is this about?"
              required
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              placeholder="Tell us about your project..."
              required
            />
          </label>
          <button type="submit" className="button contact-submit">
            Send Message
          </button>
          {submitted && (
            <p className="contact-success" role="status">
              Thanks for reaching out! We'll get back to you shortly.
            </p>
          )}
        </form>

        <aside className="contact-aside">
          <section className="contact-card">
            <h2>Contact Information</h2>
            <ul className="contact-details">
              {contactDetails.map((detail) => (
                <li key={detail.label}>
                  <span className="contact-label">{detail.label}</span>
                  {detail.href ? (
                    <a href={detail.href}>{detail.value}</a>
                  ) : (
                    <span>{detail.value}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section className="contact-card">
            <h2>Business Hours</h2>
            <ul className="contact-hours">
              {businessHours.map((entry) => (
                <li key={entry.days}>
                  <span>{entry.days}</span>
                  <span>{entry.hours}</span>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </main>
  )
}
