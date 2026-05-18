export default function PortfolioWebsite() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full backdrop-blur-md bg-black/40 border-b border-white/10 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-2xl font-bold tracking-wide">Nupur Shah</h1>
          <div className="flex gap-6 text-sm md:text-base">
            <a href="#about" className="hover:text-gray-300 transition">About</a>
            <a href="#skills" className="hover:text-gray-300 transition">Skills</a>
            <a href="#projects" className="hover:text-gray-300 transition">Projects</a>
            <a href="#contact" className="hover:text-gray-300 transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 text-center bg-gradient-to-b from-black via-gray-950 to-black">
        <div>
          <p className="uppercase tracking-[0.3em] text-gray-400 mb-4 text-sm">
            VIT Bhopal University
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            CSE AIML Student <br />
            & Creative Developer
          </h1>

          <p className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl leading-relaxed mb-8">
            Passionate about Artificial Intelligence, Web Development, and Graphic Design.
            Building modern digital experiences with creativity and problem-solving.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://github.com/nasaAt31"
              target="_blank"
              className="px-6 py-3 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/nupur-shah-2b7460324/"
              target="_blank"
              className="px-6 py-3 rounded-2xl border border-white/20 hover:bg-white/10 transition"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">About Me</h2>
            <p className="text-gray-400 leading-relaxed text-lg">
              I am a B.Tech Computer Science Engineering (AIML) student at VIT Bhopal
              University with a strong interest in Artificial Intelligence, Machine
              Learning, Software Development, and UI/UX Design.
            </p>

            <p className="text-gray-400 leading-relaxed text-lg mt-6">
              Along with technical skills, I actively contribute to creative communities
              as Lead Graphic Designer at Null VITB and Student Coordinator of the
              Gujarati Club.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
              <h3 className="text-3xl font-bold">8.79</h3>
              <p className="text-gray-400 mt-2">Current CGPA</p>
            </div>

            <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
              <h3 className="text-3xl font-bold">3+</h3>
              <p className="text-gray-400 mt-2">Projects</p>
            </div>

            <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
              <h3 className="text-3xl font-bold">AIML</h3>
              <p className="text-gray-400 mt-2">Specialization</p>
            </div>

            <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
              <h3 className="text-3xl font-bold">Design</h3>
              <p className="text-gray-400 mt-2">Creative Skills</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Technical Skills</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <h3 className="text-2xl font-semibold mb-6">Programming</h3>
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 rounded-full bg-white/10">Python</span>
                <span className="px-4 py-2 rounded-full bg-white/10">C++</span>
                <span className="px-4 py-2 rounded-full bg-white/10">Java</span>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <h3 className="text-2xl font-semibold mb-6">Tools</h3>
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 rounded-full bg-white/10">Git</span>
                <span className="px-4 py-2 rounded-full bg-white/10">GitHub</span>
                <span className="px-4 py-2 rounded-full bg-white/10">VS Code</span>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <h3 className="text-2xl font-semibold mb-6">Design</h3>
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 rounded-full bg-white/10">Canva</span>
                <span className="px-4 py-2 rounded-full bg-white/10">Figma</span>
                <span className="px-4 py-2 rounded-full bg-white/10">Photoshop</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Projects</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:scale-[1.02] transition">
              <h3 className="text-2xl font-semibold mb-4">
                Edunexus Learning Platform
              </h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                Interactive educational platform featuring Physics, Chemistry, and
                Mathematics modules with immersive learning experiences.
              </p>

              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 rounded-full bg-white/10">TypeScript</span>
                <span className="px-4 py-2 rounded-full bg-white/10">HTML</span>
                <span className="px-4 py-2 rounded-full bg-white/10">CSS</span>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:scale-[1.02] transition">
              <h3 className="text-2xl font-semibold mb-4">
                3D Vector Addition Simulator
              </h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                Educational simulation for visualizing 3D vector operations with
                dynamic interaction and mathematical visualization.
              </p>

              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 rounded-full bg-white/10">TypeScript</span>
                <span className="px-4 py-2 rounded-full bg-white/10">UI/UX</span>
                <span className="px-4 py-2 rounded-full bg-white/10">Visualization</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="py-24 px-6 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            Leadership & Experience
          </h2>

          <div className="space-y-6">
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <h3 className="text-2xl font-semibold">Lead Graphic Designer</h3>
              <p className="text-gray-400 mt-2">Null VITB</p>
            </div>

            <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <h3 className="text-2xl font-semibold">Graphic Designer</h3>
              <p className="text-gray-400 mt-2">Advitya'26 – VIT Bhopal Main Fest</p>
            </div>

            <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <h3 className="text-2xl font-semibold">Student Coordinator</h3>
              <p className="text-gray-400 mt-2">Gujarati Club – VIT Bhopal</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-5xl font-bold mb-6">Let’s Connect</h2>

          <p className="text-gray-400 text-lg leading-relaxed mb-10">
            Interested in collaborating, internships, or creative technical projects?
            Feel free to connect with me.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:nupurshah038@gmail.com"
              className="px-6 py-3 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition"
            >
              Email Me
            </a>

            <a
              href="https://github.com/nasaAt31"
              target="_blank"
              className="px-6 py-3 rounded-2xl border border-white/20 hover:bg-white/10 transition"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
