import { useScrollReveal } from "../hooks/useScrollReveal";
import { portfolioData } from "../data/portfolio";
import { SectionHeader } from "./Skills";

const contactItems = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: "Email",
    getValue: (d) => d.email,
    getHref: (d) => `mailto:${d.email}`,
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: "Phone",
    getValue: (d) => d.phone,
    getHref: (d) => `tel:${d.phone}`,
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: "Location",
    getValue: (d) => d.location,
    getHref: () => null,
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
    label: "LinkedIn",
    getValue: () => "muhammad-zeeshan-b21828201",
    getHref: (d) => d.linkedin,
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
      </svg>
    ),
    label: "GitHub",
    getValue: () => "Add your username",
    getHref: (d) => d.github,
  },
];

function ContactCard({ item, delay }) {
  const ref = useScrollReveal(0.1);
  const href = item.getHref(portfolioData);
  const value = item.getValue(portfolioData);

  const cardClass = "reveal card-hover-light bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 flex items-center gap-4 shadow-card dark:shadow-card-dark";
  const iconClass = "w-11 h-11 rounded-xl bg-primary/10 border border-primary/15 flex items-center justify-center text-primary flex-shrink-0";

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cardClass + " no-underline"}
        style={{ transitionDelay: `${delay}ms` }}
      >
        <div className={iconClass}>{item.icon}</div>
        <div className="min-w-0">
          <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest font-bold mb-1">{item.label}</p>
          <p className="text-slate-700 dark:text-slate-200 text-sm font-semibold truncate">{value}</p>
        </div>
      </a>
    );
  }

  return (
    <div ref={ref} className={cardClass} style={{ transitionDelay: `${delay}ms` }}>
      <div className={iconClass}>{item.icon}</div>
      <div className="min-w-0">
        <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mb-1">{item.label}</p>
        <p className="text-slate-700 text-sm font-semibold truncate">{value}</p>
      </div>
    </div>
  );
}

function CtaBlock() {
  const ref = useScrollReveal();
  return (
    <div ref={ref} className="reveal mb-10">
      <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed mb-6">
        I'm currently open to new opportunities — whether it's a full-time role,
        freelance project, or a collaboration. Feel free to reach out and I'll get
        back to you as soon as possible.
      </p>
      <a
        href={`mailto:${portfolioData.email}`}
        className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary-dark transition-all duration-200 shadow-lg shadow-primary/25"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Say Hello
      </a>
    </div>
  );
}

function EducationBlock() {
  const ref = useScrollReveal();
  const { education } = portfolioData;
  return (
    <div ref={ref} className="reveal">
      <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4">Education</h3>
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 flex items-start gap-4 shadow-card dark:shadow-card-dark">
        <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
          <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
            <path d="M12 14l9-5-9-5-9 5 9 5z" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div>
          <p className="text-slate-800 dark:text-slate-100 font-bold text-base">{education.degree}</p>
          <p className="text-primary text-sm font-semibold mt-0.5">{education.school}</p>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">{education.location}</p>
        </div>
      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="py-28 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Let's Connect"
          title="Get In"
          accent="Touch"
          subtitle="Available for new opportunities"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <CtaBlock />
            <EducationBlock />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 content-start">
            {contactItems
              .filter((item) => item.label !== "GitHub" || portfolioData.github)
              .map((item, i) => (
                <ContactCard key={item.label} item={item} delay={i * 70} />
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
