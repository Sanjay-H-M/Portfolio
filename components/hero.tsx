"use client"

import Link from "next/link"
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react"

export default function Hero() {
  return (
    <section className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-20">
      <div className="max-w-4xl mx-auto text-center fade-in">
        {/* Profile Image */}
        <div className="mb-8 flex justify-center">
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-accent p-1 hover-lift">
            <img src="/Sanjay H M.jpg" alt="Profile" className="w-full h-full rounded-full object-cover" />
          </div>
        </div>

        {/* Name and Title */}
        <h1 className="text-5xl md:text-6xl font-bold mb-4 text-balance">Sanjay H M</h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-6 text-balance">
          Full Stack Developer & Creative Problem Solver
        </p>

        {/* Career Objective */}
        <p className="text-lg text-foreground/80 max-w-2xl mx-auto mb-8 leading-relaxed">
          Passionate about building elegant, scalable solutions that solve real-world problems. Specialized in modern
          web technologies with a focus on user experience and clean code.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link
            href="/projects"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-accent transition-all duration-300 hover-lift font-semibold"
          >
            View My Work
            <ArrowRight size={20} />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary hover:text-primary-foreground transition-all duration-300 font-semibold"
          >
            Get In Touch
          </Link>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-6">
          <a
            href="https://github.com/Sanjay-H-M"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg bg-secondary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover-lift"
            aria-label="GitHub"
          >
            <Github size={24} />
          </a>
          <a
            href="https://www.linkedin.com/in/sanjayhm2705"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg bg-secondary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover-lift"
            aria-label="LinkedIn"
          >
            <Linkedin size={24} />
          </a>
          <a
            href="mailto:sanjayhm271@gmail.com"
            className="p-3 rounded-lg bg-secondary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover-lift"
            aria-label="Email"
          >
            <Mail size={24} />
          </a>
        </div>
      </div>
    </section>
  )
}
