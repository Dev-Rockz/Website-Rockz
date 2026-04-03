"use client";
import { useScrollReveal, scrollStyle } from "./useScrollReveal";
import { ProfileCard } from "./ProfileCard";
import { SKILLS, SkillLogo } from "./SkillLogos";

const STATS = [
  { value: "10+", label: "Projects"   },
  { value: "3+",  label: "Clients"    },
  { value: "2+",  label: "Years Exp." },
];

const GRADIENT_TEXT = {
  backgroundImage: "linear-gradient(135deg, #818cf8, #6366f1, #4f46e5)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

export default function About() {
  const [imgRef,    imgState]    = useScrollReveal({ threshold: 0.1 });
  const [quoteRef,  quoteState]  = useScrollReveal({ threshold: 0.1 });
  const [labelRef,  labelState]  = useScrollReveal();
  const [nameRef,   nameState]   = useScrollReveal();
  const [roleRef,   roleState]   = useScrollReveal();
  const [bio1Ref,   bio1State]   = useScrollReveal();
  const [bio2Ref,   bio2State]   = useScrollReveal();
  const [skillsRef, skillsState] = useScrollReveal();
  const [statsRef,  statsState]  = useScrollReveal();

  return (
    <section
      id="about"
      className="relative min-h-screen bg-zinc-950 px-6 py-28 flex items-center overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-indigo-600/5 blur-[140px]" />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-center lg:items-start">

          {/* ── LEFT ── */}
          <ProfileCard
            scrollStyle={scrollStyle}
            imgRef={imgRef}   imgState={imgState}
            quoteRef={quoteRef} quoteState={quoteState}
          />

          {/* ── RIGHT: details ── */}
          <div className="flex flex-col gap-6 lg:pt-2 flex-1 min-w-0">

            <span ref={labelRef} style={scrollStyle(labelState, "0ms")} className="text-indigo-400 text-sm font-medium tracking-widest uppercase">
              About Me
            </span>

            <h2 ref={nameRef} style={scrollStyle(nameState, "80ms")} className="text-4xl md:text-5xl font-bold text-white leading-tight">
              Rocky <span style={GRADIENT_TEXT}>Pabalate.</span>
            </h2>

            <div ref={roleRef} style={scrollStyle(roleState, "140ms")} className="flex flex-wrap gap-2">
              {["Mobile Developer", "Web Developer", "Backend Developer"].map((r) => (
                <span key={r} className="px-3 py-1 text-xs font-medium rounded-full text-indigo-300 border border-indigo-500/30" style={{ background: "rgba(99,102,241,0.08)" }}>
                  {r}
                </span>
              ))}
            </div>

            <p ref={bio1Ref} style={scrollStyle(bio1State, "180ms")} className="text-zinc-400 text-base leading-relaxed">
              I'm a passionate developer based in the Philippines, with a primary focus on{" "}
              <span className="text-white font-medium">mobile development</span> — building polished, performant apps with{" "}
              <span className="text-indigo-400">React Native</span> and <span className="text-indigo-400">Flutter</span>.
              I bring the same care to web and backend work, crafting full-stack experiences end to end.
            </p>

            <p ref={bio2Ref} style={scrollStyle(bio2State, "220ms")} className="text-zinc-400 text-base leading-relaxed">
              I build with <span className="text-white font-medium">Next.js</span>,{" "}
              <span className="text-white font-medium">Tailwind CSS</span>, and{" "}
              <span className="text-white font-medium">Node.js</span> on the web, backed by solid database design and clean REST APIs.
              When I'm not shipping features, I'm exploring new tech or leveling up my craft.
            </p>

            <div style={scrollStyle(skillsState, "240ms")} className="h-px bg-gradient-to-r from-indigo-500/30 via-indigo-500/10 to-transparent" />

            <div ref={skillsRef} style={scrollStyle(skillsState, "260ms")}>
              <p className="text-xs text-zinc-500 uppercase tracking-widest mb-4 font-medium">Technologies</p>
              <div className="flex flex-wrap gap-3">
                {SKILLS.map((skill) => <SkillLogo key={skill.name} {...skill} />)}
              </div>
            </div>

            <div ref={statsRef} style={scrollStyle(statsState, "300ms")} className="flex gap-8 pt-2">
              {STATS.map(({ value, label }) => (
                <div key={label} className="flex flex-col">
                  <span className="text-3xl font-bold" style={GRADIENT_TEXT}>{value}</span>
                  <span className="text-zinc-500 text-xs uppercase tracking-widest mt-1">{label}</span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}