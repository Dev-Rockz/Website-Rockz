const links = {
  Nav: ["Home", "Projects", "About"],
  Connect: [
    { label: "GitHub", href: "https://github.com/" },
    { label: "LinkedIn", href: "https://linkedin.com/" },
    { label: "Email", href: "mailto:you@email.com" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800/60">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between gap-10">

          {/* Brand */}
          <div className="flex flex-col gap-3 max-w-xs">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-xs font-bold">
                R
              </span>
              <span className="text-white font-semibold text-sm">
                rockz<span className="text-indigo-400">.</span>
              </span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Building clean and modern web experiences. Open to freelance and full-time roles.
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-16">
            <div>
              <p className="text-xs font-medium text-zinc-500 uppercase tracking-widest mb-4">
                Nav
              </p>
              <ul className="flex flex-col gap-2.5">
                {links.Nav.map((item) => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase()}`}
                      className="text-sm text-zinc-400 hover:text-white transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-medium text-zinc-500 uppercase tracking-widest mb-4">
                Connect
              </p>
              <ul className="flex flex-col gap-2.5">
                {links.Connect.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} target="_blank" rel="noopener noreferrer"
                      className="text-sm text-zinc-400 hover:text-white transition-colors">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-zinc-800/60 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-zinc-600">
          <p>© {new Date().getFullYear()} rockz. All rights reserved.</p>
          <p>Designed & built with Next.js + Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}