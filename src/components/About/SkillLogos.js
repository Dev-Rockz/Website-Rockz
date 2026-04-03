export const SKILLS = [
  { name: "React Native", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Flutter",      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" },
  { name: "Next.js",      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
  { name: "React",        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Tailwind CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "Node.js",      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "Express",      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
  { name: "PostgreSQL",   logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
  { name: "Git",          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "Figma",        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
];

export function SkillLogo({ name, logo }) {
  return (
    <div
      title={name}
      className="group relative w-10 h-10 flex items-center justify-center rounded-xl border border-zinc-700/50 bg-zinc-900/60 hover:border-indigo-500/50"
      style={{
        transitionProperty: "border-color, box-shadow",
        transitionDuration: "0.25s",
        transitionTimingFunction: "ease",
      }}
      onMouseEnter={e => e.currentTarget.style.boxShadow = "0 0 12px 2px rgba(99,102,241,0.35)"}
      onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logo}
        alt={name}
        width={24}
        height={24}
        className="w-6 h-6 object-contain"
        style={{
          transitionProperty: "filter",
          transitionDuration: "0.25s",
          transitionTimingFunction: "ease",
          filter: "grayscale(40%) brightness(0.85)",
        }}
        onMouseEnter={e => e.currentTarget.style.filter = "grayscale(0%) brightness(1.1) drop-shadow(0 0 6px rgba(99,102,241,0.7))"}
        onMouseLeave={e => e.currentTarget.style.filter = "grayscale(40%) brightness(0.85)"}
      />
    </div>
  );
}