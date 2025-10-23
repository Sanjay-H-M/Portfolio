"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import About from "@/components/about"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <About />
      <Footer />
    </div>
  )
}
