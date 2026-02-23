import { useState } from "react";
import { portfolioData } from "../data/portfolio";
import { SectionHeader } from "./Skills";

export default function Experience() {
  const { experience } = portfolioData;
  const [activeIdx, setActiveIdx] = useState(0);
  const active = experience[activeIdx];

  return (
    <section id="experience" className="py-28 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Where I've Worked"
          title="Work"
          accent="Experience"
          subtitle="My professional journey"
        />

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-56 flex lg:flex-col flex-row overflow-x-auto lg:overflow-visible gap-1 pb-2 lg:pb-0 flex-shrink-0">
            {experience.map((exp, i) => (
              <button
                key={exp.company}
                onClick={() => setActiveIdx(i)}
                className={`whitespace-nowrap lg:whitespace-normal text-left px-4 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 border ${
                  activeIdx === i
                    ? "bg-primary/10 border-primary/30 text-primary"
                    : "bg-transparent border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                <div className="font-bold">{exp.company}</div>
                <div className="text-xs opacity-60 mt-0.5 font-normal">{exp.period}</div>
              </button>
            ))}
          </div>

          <div className="flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-8 lg:p-10 shadow-card dark:shadow-card-dark">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8">
              <div>
                <h3 className="text-slate-800 dark:text-slate-100 font-bold text-xl lg:text-2xl mb-1">{active.role}</h3>
                <p className="text-primary font-bold text-base">{active.company}</p>
              </div>
              <div className="flex flex-col items-start sm:items-end gap-2 flex-shrink-0">
                <span className="px-4 py-1.5 bg-primary/10 border border-primary/20 text-primary text-xs font-bold rounded-full tracking-wide">
                  {active.period}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-medium">
                  <svg className="w-3 h-3" viewBox="0 0 12 12" fill="currentColor">
                    <path d="M6 0C3.79 0 2 1.79 2 4c0 3 4 8 4 8s4-5 4-8c0-2.21-1.79-4-4-4zm0 5.5C5.17 5.5 4.5 4.83 4.5 4S5.17 2.5 6 2.5 7.5 3.17 7.5 4 6.83 5.5 6 5.5z"/>
                  </svg>
                  {active.location}
                </span>
              </div>
            </div>

            <div className="h-px bg-gradient-to-r from-primary/20 via-primary/5 to-transparent mb-8" />

            <ul className="space-y-4">
              {active.bullets.map((bullet, i) => (
                <li key={i} className="flex gap-4 items-start group">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 group-hover:scale-125 transition-transform duration-200" />
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed group-hover:text-slate-800 dark:group-hover:text-slate-100 transition-colors duration-200">
                    {bullet}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
