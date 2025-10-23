"use client"

export default function Resume() {
  const skills = {
    "Programming Languages": ["JavaScript", "TypeScript", "Python", "Java", "SQL","C"],
    Frontend: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
    Backend: ["Node.js", "Express", "MongoDB", "REST APIs"],
    "Tools & IDEs": ["Git", "VS Code", "Figma", "Postman"],
  }

    const certifications = [
      "MongoDB Certified Associate Developer in Python",
      "Various Course Completion Certificates in Infosys SpringBoard",
      "Generative AI for Software Development"
    ];

    const achievements = [
      "Participated in internal hackathons at college",
      "Completed Generative AI and Agentic AI crash course and hackathon",
      "Developed multiple full-stack web projects"
    ];

  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-12 text-balance">Resume</h1>

        {/* Technical Skills */}
        <div className="mb-16 slide-up">
          <h2 className="text-2xl font-semibold mb-8 text-primary">Technical Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <h3 className="font-semibold text-lg mb-3 text-accent">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-secondary text-foreground rounded-full text-sm hover-lift"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mb-16 slide-up">
          <h2 className="text-2xl font-semibold mb-6 text-primary">Certifications</h2>
          <div className="space-y-3">
            {certifications.map((cert, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-secondary rounded-lg hover-lift">
                <span className="text-primary text-xl">✓</span>
                <span className="font-medium">{cert}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="slide-up">
          <h2 className="text-2xl font-semibold mb-6 text-primary">Achievements & Awards</h2>
          <div className="space-y-3">
            {achievements.map((achievement, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-secondary rounded-lg hover-lift">
                <span className="text-accent text-xl">⭐</span>
                <span className="font-medium">{achievement}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
