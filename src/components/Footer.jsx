import { portfolioData } from "../data/portfolio";

export default function Footer() {
  const { github, linkedin, email } = portfolioData;
  const year = new Date().getFullYear();
  const links = [
    ...(github ? [{ href: github, label: "GitHub" }] : []),
    { href: linkedin, label: "LinkedIn" },
    { href: `mailto:${email}`, label: "Email" },
  ];

  return (
    <footer className="bg-slate-100 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700 py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-slate-500 dark:text-slate-400 text-sm">
          Designed & Built by{" "}
          <span className="text-primary font-semibold">Muhammad Zeeshan</span>{" "}
          · {year}
        </p>
        <div className="flex items-center gap-6">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 dark:text-slate-400 text-xs font-semibold tracking-wide hover:text-primary transition-colors duration-200 uppercase"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
