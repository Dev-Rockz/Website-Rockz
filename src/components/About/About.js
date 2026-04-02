export default function About() {
  return (
    <section id="about" className="min-h-screen bg-zinc-950 px-6 py-24 flex items-center">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">About Me</h2>
        <p className="text-zinc-400 text-lg leading-relaxed mb-4">
          I'm a web developer based in the Philippines, passionate about building
          clean and performant digital experiences using modern tools like
          <span className="text-white"> Next.js</span>,
          <span className="text-white"> Tailwind CSS</span>, and
          <span className="text-white"> Node.js</span>.
        </p>
        <p className="text-zinc-400 text-lg leading-relaxed mb-10">
          When I'm not coding, I'm exploring new tech, designing side projects, or leveling up my skills.
        </p>

        <div className="flex flex-wrap gap-3">
          {["Next.js", "React", "Tailwind CSS", "Node.js", "PostgreSQL", "Git"].map((skill) => (
            <span key={skill}
              className="px-4 py-2 bg-zinc-800 border border-zinc-700 text-zinc-300 text-sm rounded-full">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}