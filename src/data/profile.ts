// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: "Shah Meer",
  role: "Senior Frontend Developer",
  location: "Karachi, Pakistan",
  tagline:
    "I build fast, reliable interfaces for enterprise software, currently a core banking platform used by retail and corporate customers.",
  summary:
    "Senior Frontend Developer with 4.5+ years of professional experience building enterprise-grade web applications. I specialise in Vue.js, Vuex and XState, and I currently lead a frontend sub-team on a large-scale core banking system at TeReSol. I work with micro-frontend architecture, component-based development and responsive UI, and I enjoy mentoring junior developers.",
  email: "shahmeer.bandhani@gmail.com",
  phone: "+92 311 830 1561", // shown only in the downloadable CV, not on the website
  github: "https://github.com/shahmeerrajput",
  linkedin: "https://www.linkedin.com/in/shahmeer-bandhani",
  photo: "/profile.jpg",
  cv: "/Shah-Meer-CV.pdf", // regenerate with `npm run cv` after editing this file
  stats: [
    { value: "4.5+", label: "Years of experience" },
    { value: "4–5", label: "Developers led" },
    { value: "1", label: "Core banking platform" },
  ],
};

export const experience = [
  {
    title: "Senior Software Design Engineer",
    company: "TeReSol Pvt. Ltd.",
    location: "Karachi",
    period: "Sep 2022 – Present",
    note: "Promoted to Senior in 2024",
    points: [
      "Led a frontend sub-team of 4–5 developers for about a year: assigning tasks, reviewing code and keeping feature modules on schedule.",
      "Built and maintained reusable Vue.js components and responsive feature pages for Bank Al Habib's enterprise core banking platform, in a cross-functional team of 7+ engineers.",
      "Set up and maintained Vuex stores to manage complex shared state across multiple micro-frontend modules.",
      "Wrote XState state machines for multi-step transaction flows, replacing ad-hoc conditional logic with explicit, testable state charts.",
      "Integrated independently deployed micro-frontend modules into one SPA using Webpack.",
      "Worked with backend engineers to define API contracts and integrate REST endpoints.",
      "Mentored junior developers on Vue.js best practices and led code reviews and sprint ceremonies in a Scrum team.",
    ],
  },
  {
    title: "Full-Stack Development Intern",
    company: "RA Technologies",
    location: "Karachi",
    period: "Jul 2022 – Aug 2022",
    points: [
      "Contributed to the frontend of Vizalys, a cloud-based ERP product, using AngularJS.",
      "Helped integrate REST APIs between the AngularJS frontend and a .NET Core backend.",
      "Gained hands-on experience with full-stack workflows, code reviews and Agile practices.",
    ],
  },
];

export const projects = [
  {
    name: "Bank Al Habib — Core Banking System",
    context: "TeReSol Pvt. Ltd. · 2022 – Present",
    description:
      "Enterprise banking platform serving retail and corporate users. I own several feature modules, including transaction screens, form-heavy workflows and state-driven approval pipelines.",
    tags: ["Vue.js", "Vuex", "XState", "Micro-frontends", "Webpack"],
  },
  {
    name: "News & Sentiment Detection System",
    context: "Final Year Project · PAF-KIET · 2021 – 2022",
    description:
      "A Python system that classifies news articles as real or fake with supervised machine learning, reaching 95% accuracy on the test set. Built on a dataset of 10,000+ scraped articles with NLP preprocessing for sentiment analysis.",
    tags: ["Python", "Machine Learning", "NLP", "Web scraping"],
  },
];

export const skills = [
  {
    group: "Proficient",
    items: ["JavaScript (ES6+)", "Vue.js", "Vuex", "XState", "Next.js", "Tailwind CSS", "HTML5", "CSS3", "Responsive Design", "Git (GitHub / GitLab)"],
  },
  {
    group: "Familiar / Learning",
    items: ["React", "AngularJS", "Temenos Frontend Framework", "Jest / Vitest", "Python", "MySQL", "MongoDB"],
  },
  {
    group: "Tools & Practices",
    items: ["Vite", "Webpack", "VS Code", "Taiga", "REST APIs", "Micro-frontend architecture", "Component-based development"],
  },
];

export const education = {
  degree: "BS Computer Science",
  school: "Karachi Institute of Economics and Technology (KIET)",
  year: "2022",
  grade: "CGPA 3.55 / 4.00",
  details: "Minor focus: Mobile Application Development, Web Development, Introduction to Blockchain.",
};

export const certifications = [
  {
    name: "Data Science Orientation",
    issuer: "Coursera",
    year: "2022",
  },
];
