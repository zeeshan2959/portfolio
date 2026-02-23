import { useScrollReveal } from "../hooks/useScrollReveal";
import { portfolioData } from "../data/portfolio";

function SectionHeader({ eyebrow, title, accent, subtitle }) {
  const ref = useScrollReveal();
  return (
    <div ref={ref} className="reveal mb-14">
      <p className="text-primary text-xs font-bold tracking-[4px] uppercase mb-3">{eyebrow}</p>
      <h2 className="text-[clamp(32px,4vw,52px)] font-bold tracking-tight text-slate-800 dark:text-slate-100 leading-tight">
        {title} <span className="text-primary">{accent}</span>
      </h2>
      {subtitle && (
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 tracking-widest uppercase font-medium">{subtitle}</p>
      )}
    </div>
  );
}

export { SectionHeader };

function SkillCard({ cat, delay }) {
  const ref = useScrollReveal(0.1);
  return (
    <div
      ref={ref}
      className="reveal card-hover-light bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-7 shadow-card dark:shadow-card-dark"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex items-center gap-3 mb-5">
        <span className="text-2xl">{cat.icon}</span>
        <h3 className="text-slate-800 dark:text-slate-100 font-bold text-lg">{cat.name}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {cat.skills.map((skill) => (
          <span
            key={skill}
            className="px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 rounded-full hover:text-primary hover:border-primary/30 hover:bg-primary/5 dark:hover:bg-primary/20 transition-all duration-200 cursor-default"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const { skillCategories } = portfolioData;

  return (
    <section id="skills" className="py-28 bg-slate-50 dark:bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="What I Know"
          title="Technical"
          accent="Skills"
          subtitle="Technologies and tools in my arsenal"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <SkillCard key={cat.name} cat={cat} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}
