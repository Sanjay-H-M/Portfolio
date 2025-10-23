"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import Projects from "@/components/projects"

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <Projects />
      <Footer />
    </div>
  )
}
