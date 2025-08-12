import React, { useRef, useState } from "react"
import emailjs from "emailjs-com"

const Contacts = () => {
  const form = useRef()
  const [sent, setSent] = useState(false)
  const [error, setError] = useState(null)

  const sendEmail = (e) => {
    e.preventDefault()
    setError(null)
    setSent(false)
    emailjs
      .sendForm(
        "service_itn6e7p", // Your EmailJS Service ID
        "template_ukwbqb7", // Your EmailJS Template ID
        form.current,
        "NlxeTLrESyX8hwNmt" // Your EmailJS Public Key
      )
      .then(
        (result) => {
          setSent(true)
          form.current.reset()
        },
        (err) => {
          setError("Failed to send message. Please try again.")
          // For debugging:
          // console.error(err)
        }
      )
  }

  return (
    <div className="p-6">
      {/* Hero Section */}
      <div className="hero min-h-[60vh] bg-base-200 rounded-2xl mb-10 shadow-xl">
        <div className="hero-content text-center">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-bold">Get in Touch</h1>
            <p className="py-6 text-lg">
              Whether you have a question, feedback, or just want to say hi—our
              team is here to help!
            </p>
            <button className="btn btn-primary">Support Center</button>
          </div>
        </div>
      </div>

      {/* Contact Form + Info */}
      <div className="grid md:grid-cols-2 gap-10 mb-16">
        {/* Contact Form */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="text-2xl font-semibold mb-4">Send Us a Message</h2>
            <form ref={form} className="space-y-4" onSubmit={sendEmail}>
              <input
                type="text"
                name="user_name"
                placeholder="Your Name"
                className="input input-bordered w-full"
                required
              />
              <input
                type="email"
                name="user_email"
                placeholder="Your Email"
                className="input input-bordered w-full"
                required
              />
              <textarea
                name="message"
                placeholder="Your Message"
                className="textarea textarea-bordered w-full h-32"
                required
              ></textarea>
              <button className="btn btn-primary w-full" type="submit">
                Send Message
              </button>
              {sent && (
                <div className="text-green-600 mt-2">
                  Message sent successfully!
                </div>
              )}
              {error && <div className="text-red-600 mt-2">{error}</div>}
            </form>
          </div>
        </div>

        {/* Company Info */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Contact Info</h2>
          <div>
            <p className="font-medium">📍 Address</p>
            <p>123 Sneaker Street, Cape Town, SA</p>
          </div>
          <div>
            <p className="font-medium">📞 Phone</p>
            <p>+27 68 42 11107</p>
          </div>
          <div>
            <p className="font-medium">✉️ Email</p>
            <p>veritesomwa@gmail.com</p>
          </div>
          <div>
            <p className="font-medium">⏰ Hours</p>
            <p>Mon–Fri: 9am – 6pm</p>
          </div>
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="rounded-2xl overflow-hidden shadow-xl">
        <iframe
          className="w-full h-72"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3303.903233918516!2d18.423300715240326!3d-33.91886198063727!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1dcc676d5c59d0e9%3A0x3e6b5f5b7163e62c!2sCape%20Town!5e0!3m2!1sen!2sza!4v1620000000000"
          allowFullScreen
          loading="lazy"
          title="Map"
        ></iframe>
      </div>
    </div>
  )
}

export default Contacts
