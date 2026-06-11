// data/faq.ts
export interface FAQItem {
  question: string;
  answer: string;
  category: "general" | "services" | "pricing" | "hiring";
}

export const faqs: FAQItem[] = [
  {
    category: "general",
    question: "What is YS Technology and what services do you provide?",
    answer: "YS Technology is a premium IT outsourcing and digital marketing agency. We provide comprehensive development (Web, Mobile, Custom Software, Blockchain), AI & Machine Learning, Cybersecurity, Digital Marketing (SEO, SMM, Google Ads), IT Consulting, Disaster Recovery, and Staff Augmentation."
  },
  {
    category: "general",
    question: "In which timezones does your team operate?",
    answer: "Our team operates globally. We adapt our schedules to maintain a minimum of 4 hours of daily communication overlap with clients in North America, Europe, Australia, and the Middle East."
  },
  {
    category: "services",
    question: "How do you ensure the security of our codebase and custom data?",
    answer: "We sign strict NDAs before any project details are shared. All development is conducted inside encrypted environments, and we leverage multi-factor authentication (MFA), vulnerability scanners, and automated penetration testing."
  },
  {
    category: "services",
    question: "Can you take over or refactor an existing legacy codebase?",
    answer: "Yes. Our audit team conducts a complete code quality, security, and architectural review of your legacy application. We then outline a gradual refactoring or migration strategy to ensure zero data loss or service interruption."
  },
  {
    category: "pricing",
    question: "What pricing models do you offer for software projects?",
    answer: "We offer two flexible models: Fixed-Price contracts for well-defined project scopes, and Time & Materials (Hourly) models for agile, evolving initiatives. You can use our Pricing page calculator to generate an immediate cost estimation."
  },
  {
    category: "hiring",
    question: "How does the 'Dedicated Developer' hiring process work?",
    answer: "We share vetted profiles matching your requirements within 48 hours. You interview and select the candidate. Once finalized, the expert works full-time exclusively for your company, reporting directly on your workspace tools (Jira, Slack, Teams)."
  }
];
