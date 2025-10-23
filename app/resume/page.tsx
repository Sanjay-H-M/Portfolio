"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import Resume from "@/components/resume"

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <Resume />
      <Footer />
    </div>
  )
}
