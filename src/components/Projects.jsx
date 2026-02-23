import { useScrollReveal } from "../hooks/useScrollReveal";
import { portfolioData } from "../data/portfolio";
import { SectionHeader } from "./Skills";

function ProjectCard({ project, index }) {
  const ref = useScrollReveal(0.1);
  return (
    <a
      ref={ref}
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="reveal card-hover-light group relative bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-8 flex flex-col overflow-hidden no-underline shadow-card dark:shadow-card-dark"
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="text-6xl font-bold text-primary/10 leading-none mb-6 select-none">0{index + 1}</div>
      <span className="mb-4 self-start px-3 py-1 bg-primary/10 border border-primary/20 text-primary text-xs font-bold rounded-full tracking-wide">{project.tag}</span>
      <h3 className="text-slate-800 dark:text-slate-100 font-bold text-xl mb-3 group-hover:text-primary transition-colors duration-200">{project.name}</h3>
      <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6 flex-1">{project.description}</p>
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tech.map((t) => (
          <span key={t} className="px-2.5 py-1 text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-md">{t}</span>
        ))}
      </div>
      <div className="flex items-center gap-2 text-primary text-sm font-bold group-hover:gap-3 transition-all duration-200">
        View Project <span className="text-base">→</span>
      </div>
    </a>
  );
}

export default function Projects() {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="py-28 bg-slate-50 dark:bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Things I've Built"
          title="Featured"
          accent="Projects"
          subtitle="A selection of my notable work"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
