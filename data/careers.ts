// data/careers.ts
export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  salary: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
}

export const jobOpenings: JobOpening[] = [
  {
    id: "snr-nextjs-dev",
    title: "Senior Next.js Developer",
    department: "Engineering",
    location: "Remote (Global) / Hybrid",
    type: "Full-Time",
    experience: "5+ Years",
    salary: "$3,000 - $4,500 / month",
    description: "We are seeking a senior Next.js developer to lead the front-end architecture of our international SaaS client portals. You will build highly responsive, server-side rendered interfaces and optimize load times.",
    requirements: [
      "Expert knowledge of React, Next.js (App Router), and TypeScript.",
      "Experience setting up state management systems (Zustand, Redux).",
      "Solid understanding of Tailwind CSS and Framer Motion for micro-animations.",
      "Familiarity with performance profiling (Lighthouse, Core Web Vitals)."
    ],
    responsibilities: [
      "Architect clean, modular React component hierarchies.",
      "Integrate headless GraphQL and REST APIs securely.",
      "Mentor junior front-end developers through pull request reviews.",
      "Optimize web apps for mobile responsiveness and performance."
    ]
  },
  {
    id: "seo-expert-global",
    title: "International Technical SEO Expert",
    department: "Digital Marketing",
    location: "Remote",
    type: "Full-Time",
    experience: "4+ Years",
    salary: "$2,000 - $3,500 / month",
    description: "Join our SEO desk to optimize global enterprise e-commerce portals. You will construct site-wide keyword maps, build technical SEO audits, and direct backlink campaigns to drive organic growth.",
    requirements: [
      "Proven track record ranking sites in competitive global industries.",
      "Deep expertise using Ahrefs, Semrush, Screaming Frog, and GSC.",
      "Understanding of schema markup, site taxonomy, and rendering budgets.",
      "Excellent communication skills and report preparation."
    ],
    responsibilities: [
      "Perform monthly comprehensive site speed and crawl audits.",
      "Build high-quality backlinks and orchestrate content frameworks.",
      "Configure local and global structured schema markup.",
      "Provide daily analytics reports detailing organic traffic and conversions."
    ]
  },
  {
    id: "qa-automation-eng",
    title: "QA Automation Engineer",
    department: "Quality Assurance",
    location: "Hybrid (Office / Remote)",
    type: "Full-Time",
    experience: "3+ Years",
    salary: "$1,800 - $2,800 / month",
    description: "We are looking for a QA engineer to build automated end-to-end testing pipelines. You will write robust scripts to stress-test UI actions and API return states before production rollouts.",
    requirements: [
      "Strong experience writing test scripts in Playwright, Cypress, or Selenium.",
      "Knowledge of Javascript/Typescript or Python.",
      "Experience integrating tests with Github Actions or GitLab CI/CD pipelines.",
      "Familiarity with load testing tools like k6 or JMeter."
    ],
    responsibilities: [
      "Write and maintain Cypress / Playwright test files.",
      "Construct detailed manual test cases for new feature requests.",
      "Monitor build failures in pipelines and triage bugs with developers.",
      "Perform regular security compliance scans."
    ]
  }
];
