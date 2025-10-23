"use client"

export default function About() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-12 text-balance">About Me</h1>

        {/* Bio Section */}
        <div className="mb-16 slide-up">
          <h2 className="text-2xl font-semibold mb-6 text-primary">Professional Summary</h2>
          <p className="text-lg text-foreground/80 leading-relaxed mb-4">
            I'm a passionate developer with a strong foundation in computer science and a proven track record of
            delivering high-quality software solutions. With expertise in full-stack development, I combine technical
            excellence with creative problem-solving to build applications that make a real impact.
          </p>
          <p className="text-lg text-foreground/80 leading-relaxed">
            My journey in tech started with a curiosity about how things work, which evolved into a career dedicated to
            creating elegant, user-centric solutions. I thrive in collaborative environments and am always eager to
            learn new technologies and best practices.
          </p>
        </div>

        {/* Education */}
        <div className="mb-16 slide-up">
          <h2 className="text-2xl font-semibold mb-6 text-primary">Education</h2>
          <div className="space-y-6">
            {/* Bachelor Degree */}
            <div className="border-l-4 border-primary pl-6 hover-lift">
              <h3 className="text-xl font-semibold">Bachelor of Engineering in Computer Science</h3>
              <p className="text-muted-foreground">Bapuji Institute of Engineering & Technology • Sept 2023 - Sept 2027</p>
              <p className="text-foreground/80 mt-2">CGPA: 8.90/10.00</p>
              <p className="text-foreground/80 mt-2">
                Relevant Coursework: Data Structures, Algorithms, Web Development, Database Systems
              </p>
            </div>

            {/* Pre-University / Higher Secondary */}
            <div className="border-l-4 border-primary pl-6 hover-lift">
              <h3 className="text-xl font-semibold">Science Academy Pre-University College</h3>
              <p className="text-muted-foreground">Davangere, Karnataka • Aug 2021 - May 2023</p>
              <p className="text-foreground/80 mt-2">Percentage: 91.16%</p>
            </div>

            {/* Class X */}
            <div className="border-l-4 border-primary pl-6 hover-lift">
              <h3 className="text-xl font-semibold">Secondary Education (Class X)</h3>
              <p className="text-muted-foreground">
                Davangere, Karnataka • Karnataka School Examination and Assessment Board • June 2020 - July 2021
              </p>
              <p className="text-foreground/80 mt-2">Percentage: 94.08%</p>
            </div>
          </div>
        </div>

        {/* Hobbies & Interests */}
        <div className="slide-up">
          <h2 className="text-2xl font-semibold mb-6 text-primary">Hobbies & Interests</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              "Watching Cricket",
              "Watching Web Series & Movies",
              "Exploring New Places",
              "Open Source Contribution",
              "Competitive Programming",
              "Web Development Projects"
            ].map((hobby) => (
              <div key={hobby} className="p-4 bg-secondary rounded-lg hover-lift text-center">
                <p className="font-semibold text-foreground">{hobby}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
