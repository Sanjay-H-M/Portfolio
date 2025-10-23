"use client"

import { ExternalLink, Github } from "lucide-react"

export default function Projects() {
  const projects = [
    {
      title: "Full Stack Chat Application",
      description:"A real-time chat platform with user authentication, one-on-one and group messaging, and live status updates.",
      tech: ["Next.js", "TypeScript", "Socket.io", "MongoDB", "Tailwind CSS"],
      github: "https://github.com/Sanjay-H-M/fullstack-chat-app",
      live: "https://chat-app-xte9.onrender.com/",
      image: "/Chat app.png",
    },
    {
      title: "React Weather Application",
      description:
        "A weather forecasting app that displays real-time weather conditions, temperature, and 5-day forecasts using the OpenWeatherMap API.",
      tech: ["React", "OpenWeatherMap API", "Tailwind CSS", "Axios"],
      github: "https://github.com/Sanjay-H-M/Weather-app",
      live: "https://weather-app-phi-five-34.vercel.app/",
      image: "/weather.png",
    },
    {
      title: "Crypto Price Tracker",
      description:"A real-time cryptocurrency tracking application that displays live price updates, market trends, and historical charts using CoinGecko API.",
      tech: ["Next.js", "CoinGecko API", "Chart.js", "Tailwind CSS"],
      github: "https://github.com/Sanjay-H-M/crypto",
      live: "https://crypto-iota-ruby.vercel.app/",
      image: "/image.png",
    },
    {
      title: "Secure Password Manager",
      description:
        "A password management application that allows users to securely store, retrieve, and generate strong passwords with encryption and authentication features.",
      tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
      github: "https://github.com/Sanjay-H-M/Password-Manager",
      live: "https://password-manager-rouge-beta.vercel.app/",
      image: "/passop.png",
    },
    {
      title: "Todo Application",
      description:"A productivity app that allows users to create, update, and manage tasks with features like task prioritization, deadlines, and local storage for offline use.",
      tech: ["React", "TypeScript", "Tailwind CSS", "LocalStorage"],
      github: "https://github.com/Sanjay-H-M/Todo",
      live: "https://todo-three-lyart-97.vercel.app/",
      image: "/todo.png",
    },
    {
      title: "Calculator Application",
      description:"A web-based calculator with basic and advanced arithmetic operations, supporting keyboard input and responsive design for all devices.",
      tech: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/Sanjay-H-M/Calulator",
      live: "https://calculator-beta-virid.vercel.app/",
      image: "/calculator.png",
    }
  ]

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-12 text-balance">Projects</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-card rounded-lg overflow-hidden border border-border hover-lift group">
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden bg-secondary">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-foreground/80 mb-4 leading-relaxed">{project.description}</p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span key={tech} className="px-2 py-1 bg-secondary text-foreground text-xs rounded font-medium">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors"
                  >
                    <Github size={18} />
                    <span className="text-sm font-medium">Code</span>
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors"
                  >
                    <ExternalLink size={18} />
                    <span className="text-sm font-medium">Live Demo</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
