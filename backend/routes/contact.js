const express = require("express")
const nodemailer = require("nodemailer")
const router = express.Router()

router.post("/", async (req, res) => {
  const { name, email, message } = req.body

  // Configure your transporter
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "veritesomwa@gmail.com",
      pass: "tomtomGT96", // Use App Password, not your real password
    },
  })

  const mailOptions = {
    from: email,
    to: "veritesomwa@gmail.com",
    subject: `Contact Form Message from ${name}`,
    text: message,
  }

  try {
    await transporter.sendMail(mailOptions)
    res.status(200).json({ success: true })
  } catch (err) {
    res.status(500).json({ error: "Failed to send email" })
  }
})

module.exports = router

// In server.js
const contactRoutes = require("./routes/contact")
app.use("/api/contact", contactRoutes)

// In Contacts.jsx
import React, { useState } from "react"

const Contacts = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [sent, setSent] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setSent(false)
    try {
      const res = await fetch("http://localhost:4000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      if (res.ok) setSent(true)
      else setError("Failed to send message.")
    } catch {
      setError("Failed to send message.")
    }
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        className="input input-bordered w-full"
        value={form.name}
        onChange={handleChange}
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Your Email"
        className="input input-bordered w-full"
        value={form.email}
        onChange={handleChange}
        required
      />
      <textarea
        name="message"
        placeholder="Your Message"
        className="textarea textarea-bordered w-full h-32"
        value={form.message}
        onChange={handleChange}
        required
      ></textarea>
      <button className="btn btn-primary w-full" type="submit">
        Send Message
      </button>
      {sent && <div className="text-green-600 mt-2">Message sent!</div>}
      {error && <div className="text-red-600 mt-2">{error}</div>}
    </form>
  )
}
