"use client"

import type React from "react"

import { useState } from "react"
import { Mail, Phone, MapPin, Github, Linkedin, Twitter } from "lucide-react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the form data to a backend service
    console.log("Form submitted:", formData)
    setSubmitted(true)
    setFormData({ name: "", email: "", subject: "", message: "" })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Get In Touch</h1>
        <p className="text-lg text-foreground/80 mb-12">
          Have a question or want to collaborate? I'd love to hear from you. Feel free to reach out!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="flex gap-4 hover-lift p-4 rounded-lg bg-secondary">
              <Mail className="text-primary flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="font-semibold mb-1">Email</h3>
                <a href="mailto:sanjayhm271@gmail.com" className="text-primary hover:text-accent transition-colors">
                  sanjayhm271@gmail.com
                </a>
              </div>
            </div>

            <div className="flex gap-4 hover-lift p-4 rounded-lg bg-secondary">
              <Phone className="text-primary flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="font-semibold mb-1">Phone</h3>
                <a href="tel:+918217806919" className="text-primary hover:text-accent transition-colors">
                  +91 8217806919
                </a>
              </div>
            </div>

            <div className="flex gap-4 hover-lift p-4 rounded-lg bg-secondary">
              <MapPin className="text-primary flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="font-semibold mb-1">Location</h3>
                <p className="text-foreground/80">Davangere, Karnataka, India</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
                  placeholder="Your message here..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-accent transition-all duration-300 font-semibold hover-lift"
              >
                Send Message
              </button>

              {submitted && (
                <div className="p-4 bg-green-100 text-green-800 rounded-lg text-center font-medium animate-in fade-in">
                  ✓ Message sent successfully! I'll get back to you soon.
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-border pt-12">
          <h2 className="text-2xl font-semibold mb-6 text-center">Connect With Me</h2>
          <div className="flex justify-center gap-6">
            <a
              href="https://github.com/Sanjay-H-M"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-lg bg-secondary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover-lift"
              aria-label="GitHub"
            >
              <Github size={28} />
            </a>
            <a
              href="https://www.linkedin.com/in/sanjayhm2705"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-lg bg-secondary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover-lift"
              aria-label="LinkedIn"
            >
              <Linkedin size={28} />
            </a>
            <a
              href="https://x.com/Sanjay1974470?t=lPlccaZVRUrT63o4b_yirA&s=08"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-lg bg-secondary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover-lift"
              aria-label="Twitter"
            >
              <Twitter size={28} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
