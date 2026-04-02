export default function Home() {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center items-center text-center bg-zinc-950 px-6 pt-20">
      <span className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-4">
        Welcome
      </span>
      <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
        Building things <br />
        <span className="text-indigo-500">that matter.</span>
      </h1>
      <p className="mt-6 text-zinc-400 max-w-xl text-lg">
        A developer crafting clean, fast, and modern web experiences.
      </p>
      <a href="#projects"
        className="mt-10 px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full text-sm font-medium transition-colors duration-200">
        View Projects →
      </a>
    </section>
  );
}