"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import Contact from "@/components/contact"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <Contact />
      <Footer />
    </div>
  )
}
