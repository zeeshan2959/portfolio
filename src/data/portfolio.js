export const portfolioData = {
  name: "Muhammad Zeeshan",
  title: "Software Engineer",
  profileImage: `${process.env.PUBLIC_URL || ""}/images/profile.png`,
  email: "mzeeshan02959@gmail.com",
  phone: "+92 308 4902959",
  location: "Karim Market, Lahore, Pakistan",
  linkedin: "https://www.linkedin.com/in/muhammad-zeeshan-b21828201/",
  github: "",
  profile:
    "Front-End Developer | React.js Specialist. Creative and detail-oriented with 4+ years of experience building responsive web apps using React.js, Next.js, and modern UI frameworks like Tailwind CSS and MUI. Proficient in integrating REST APIs and optimizing performance for seamless user experiences. Passionate about clean code, scalable architecture, and collaborating in agile teams to deliver impactful digital solutions.",

  stats: [
    { value: 4, suffix: "+", label: "Years Experience" },
    { value: 4, suffix: "", label: "Companies" },
    { value: 20, suffix: "+", label: "Projects" },
  ],

  skillCategories: [
    {
      name: "Frontend",
      icon: "🎨",
      skills: ["HTML5", "CSS3", "SASS", "Tailwind CSS", "Bootstrap 5", "Material-UI", "JavaScript", "React.js", "React Redux", "React-Bootstrap", "React-Strap", "Next.js"],
    },
    {
      name: "Backend & Data",
      icon: "⚙️",
      skills: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
    },
    {
      name: "Tools & Practices",
      icon: "🔧",
      skills: ["Git", "GitHub", "OOP", "Agile", "Code Reviews", "Lazy Loading", "Code Splitting", "State Management"],
    },
  ],

  experience: [
    {
      role: "Software Engineer (React.js)",
      company: "Companion Business Tech",
      period: "Nov 2024 – Present",
      location: "Islamabad, Pakistan",
      bullets: [
        "Led the development of a large-scale React.js application independently, managing all front-end architecture and implementation.",
        "Built scalable, reusable components with React hooks and Context API, ensuring maintainability across the project.",
        "Optimized performance and UX by implementing lazy loading, code splitting, and efficient state management.",
      ],
    },
    {
      role: "Senior Software Engineer / Frontend",
      company: "Tkxel",
      period: "Jun 2023 – Nov 2024",
      location: "Lahore, Pakistan",
      bullets: [
        "Implemented reusable UI components to streamline development and ensure design consistency.",
        "Assisted in testing and fixing front-end bugs to support smooth project delivery.",
      ],
    },
    {
      role: "Software Engineer",
      company: "LogixArray",
      period: "Jan 2022 – Jun 2023",
      location: "Lahore, Pakistan",
      bullets: [
        "Participated in code reviews and agile sprints to support the development of scalable front-end features.",
        "Debugged and optimized web components to enhance performance and improve user experience.",
      ],
    },
    {
      role: "Software Engineer",
      company: "Bearplex",
      period: "Oct 2021 – Aug 2022",
      location: "Lahore, Pakistan",
      bullets: [
        "Maintained clean, well-documented code while adhering to modern front-end best practices.",
        "Utilized Git and GitHub for version control and collaborative development.",
      ],
    },
  ],

  projects: [
    {
      name: "Companion Transport",
      url: "https://companiontransport.com/",
      tag: "NEMT",
      description:
        "Reliable Non-Emergency Medical Transportation (NEMT) services, ensuring safe and timely travel for clients with medical needs.",
      tech: ["React.js", "Tailwind CSS"],
    },
    {
      name: "Beautypass",
      url: "https://www.beautypass.app/",
      tag: "Beauty & Wellness",
      description:
        "Platform connecting users to exclusive beauty deals, appointments, and memberships at top salons and spas.",
      tech: ["React.js", "Next.js"],
    },
    {
      name: "Fasset",
      url: "https://fasset.id/",
      tag: "Fintech",
      description:
        "Digital asset platform focused on secure and accessible crypto investment solutions.",
      tech: ["React.js", "REST API"],
    },
    {
      name: "Vertex360",
      url: "https://vertex360.io/",
      tag: "SaaS / NDIS",
      description:
        "SAAS for NDIS (Austria) — onboarding, service delivery, and HRM for multiple organizations.",
      tech: ["React.js", "Tailwind CSS", "AWS", "Laravel"],
    },
    {
      name: "Opay",
      url: "https://www.opay.co.nz/",
      tag: "Payments",
      description:
        "Payment solutions platform for businesses in New Zealand.",
      tech: ["React.js", "Node.js"],
    },
    {
      name: "C-Navigator",
      url: "https://cnavigator.tech/",
      tag: "NEMT",
      description:
        "American NEMT product with Broker, Service Provider, Driver, Patient, and Admin panels.",
      tech: ["React.js", "REST API"],
    },
  ],

  education: {
    degree: "BS Computer Science",
    school: "University of Sargodha",
    location: "Sargodha, Pakistan",
    period: "2016 – 2020",
  },
};
