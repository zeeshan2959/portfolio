import { useState } from "react";
import { useAnimatedCounter } from "../hooks/useScrollReveal";
import { portfolioData } from "../data/portfolio";

function StatCard({ value, suffix, label }) {
  const { count, ref } = useAnimatedCounter(value);
  return (
    <div ref={ref} className="text-left">
      <div className="text-3xl lg:text-4xl font-bold text-primary leading-none">
        {count}
        {suffix}
      </div>
      <div className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 uppercase tracking-widest font-medium">
        {label}
      </div>
    </div>
  );
}

export default function Hero() {
  const { name, title, profile, stats, profileImage } = portfolioData;
  const [imageError, setImageError] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-800"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 dark:bg-primary/10 blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-primary/3 dark:bg-primary/5 blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(99,102,241,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          <div className="flex-1 max-w-2xl">
            <p className="text-primary text-sm font-semibold tracking-[4px] uppercase mb-5 opacity-0 animate-fadeUp delay-100">
              Hello, I'm
            </p>

            <h1 className="text-3xl sm:text-[clamp(52px,7vw,90px)] font-bold leading-[0.95] tracking-tight text-slate-800 dark:text-slate-100 mb-5 opacity-0 animate-fadeUp delay-250">
              {name.split(" ")[0]}
              <br />
              <span className="text-gradient-primary">{name.split(" ")[1]}</span>
            </h1>

            <p className="text-lg text-slate-600 dark:text-slate-300 mb-6 font-medium opacity-0 animate-fadeUp delay-400">
              <span className="text-primary font-bold">&lt;</span> {title}{" "}
              <span className="text-primary font-bold">/&gt;</span>
            </p>

            <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed max-w-lg mb-10 opacity-0 animate-fadeUp delay-550">
              {profile}
            </p>

            <div className="flex flex-wrap gap-4 mb-14 opacity-0 animate-fadeUp delay-700">
              <button
                onClick={() => scrollTo("contact")}
                className="group px-8 py-3.5 bg-primary text-white font-bold text-sm rounded-xl hover:bg-primary-dark transition-all duration-200 tracking-wide shadow-lg shadow-primary/25"
              >
                Get In Touch
                <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform duration-200">
                  →
                </span>
              </button>
              <button
                onClick={() => scrollTo("experience")}
                className="px-8 py-3.5 border-2 border-primary/40 text-primary font-bold text-sm rounded-xl hover:bg-primary/5 hover:border-primary transition-all duration-200 tracking-wide"
              >
                View Work
              </button>
              {portfolioData.github && (
                <a
                  href={portfolioData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3.5 border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 font-bold text-sm rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100 transition-all duration-200"
                >
                  GitHub ↗
                </a>
              )}
              <a
                href={portfolioData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 font-bold text-sm rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100 transition-all duration-200"
              >
                LinkedIn ↗
              </a>
            </div>

            <div className="flex flex-wrap gap-8 opacity-0 animate-fadeUp delay-850">
              {stats.map((s) => (
                <StatCard key={s.label} {...s} />
              ))}
            </div>
          </div>

          <div className="hidden lg:flex flex-col items-center gap-6 opacity-0 animate-fadeUp delay-400">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-primary/10 blur-2xl scale-110" />
              <div className="relative w-72 h-72 rounded-full border-2 border-primary/20 dark:border-primary/30 shadow-card dark:shadow-card-dark flex items-center justify-center overflow-hidden">
                {profileImage && !imageError ? (
                  <img
                    src={profileImage}
                    alt={name}
                    className="w-full h-full object-cover object-top"
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div className="text-center z-10">
                    <div className="text-6xl font-bold text-gradient-primary leading-none">
                      MZ
                    </div>
                    <div className="text-xs text-primary/60 dark:text-primary/80 mt-2 tracking-widest uppercase font-semibold">
                      React.js
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2 items-center">
              <div className="flex gap-2">
                {["React.js", "Next.js", "Tailwind CSS"].map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1.5 text-xs font-semibold bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                {["Node.js", "MongoDB", "REST API"].map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1.5 text-xs font-semibold bg-primary/10 border border-primary/20 text-primary rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary/30 dark:border-primary/50 flex justify-center pt-2">
          <div className="w-1 h-2 rounded-full bg-primary" />
        </div>
      </div>
    </section>
  );
}
