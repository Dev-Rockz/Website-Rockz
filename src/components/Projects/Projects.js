const projects = [
  { title: "Project Alpha", desc: "A full-stack web app built with Next.js and Postgres.", tag: "Next.js" },
  { title: "Project Beta", desc: "Mobile-first dashboard with real-time data updates.", tag: "React" },
  { title: "Project Gamma", desc: "E-commerce platform with Stripe payment integration.", tag: "Node.js" },
];

export default function Projects() {
  return (
    <section id="projects" className="min-h-screen bg-zinc-900 px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Projects</h2>
        <p className="text-zinc-400 mb-12">A few things I've worked on.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((p) => (
            <div key={p.title}
              className="bg-zinc-800 border border-zinc-700 rounded-2xl p-6 hover:border-indigo-500 transition-colors duration-200 group">
              <span className="text-xs font-medium text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full">
                {p.tag}
              </span>
              <h3 className="mt-4 text-white font-semibold text-lg group-hover:text-indigo-300 transition-colors">
                {p.title}
              </h3>
              <p className="mt-2 text-zinc-400 text-sm">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}