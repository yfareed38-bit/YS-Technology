// app/technologies/page.tsx
"use client";

import { useState } from "react";
import Seo from "@/utils/seo";

interface TechItem {
  name: string;
  description: string;
  badge: string;
}

const techData: Record<string, TechItem[]> = {
  frontend: [
    { name: "Next.js", description: "Production-ready framework for static & server-side rendering.", badge: "Framework" },
    { name: "React", description: "Declarative component UI library for building rich interfaces.", badge: "Library" },
    { name: "TypeScript", description: "Strict syntactical superset of JavaScript for type safety.", badge: "Language" },
    { name: "Tailwind CSS", description: "Utility-first styling system for rapid responsive layouts.", badge: "Styling" },
  ],
  backend: [
    { name: "ASP.NET Core", description: "Enterprise-grade backend runtime built by Microsoft.", badge: "Framework" },
    { name: "Node.js & Express", description: "Scalable event-driven Javascript backend runtime.", badge: "Runtime" },
    { name: "NestJS", description: "Progressive Node.js framework for architectural structure.", badge: "Framework" },
    { name: "Go / Golang", description: "High-concurrency systems language for speed and performance.", badge: "Language" },
  ],
  databases: [
    { name: "PostgreSQL", description: "Powerful open-source relational database storage.", badge: "SQL" },
    { name: "MongoDB", description: "Flexible document-based NoSQL object repository.", badge: "NoSQL" },
    { name: "Redis", description: "High-speed key-value cache memory database.", badge: "Cache" },
    { name: "SQL Server", description: "Robust enterprise transactional database system.", badge: "SQL" },
  ],
  mobile: [
    { name: "Flutter", description: "Google's UI software development toolkit for cross-platform apps.", badge: "SDK" },
    { name: "React Native", description: "Native mobile app coding using standard React structure.", badge: "Framework" },
    { name: "Swift (iOS)", description: "Apple native programming language for optimal speed.", badge: "Native" },
    { name: "Kotlin (Android)", description: "Modern language for native Android mobile engineering.", badge: "Native" },
  ],
  ai_ml: [
    { name: "PyTorch & TensorFlow", description: "Deep learning mathematical model execution libraries.", badge: "ML Library" },
    { name: "OpenAI & LLM APIs", description: "Ingestion of foundation GPT models for cognitive tasks.", badge: "API Integration" },
    { name: "LangChain & RAG", description: "Chaining agents and private database knowledge retrieval.", badge: "AI Framework" },
  ],
  cloud: [
    { name: "Amazon Web Services (AWS)", description: "Global secure cloud storage, compute & networking.", badge: "Cloud Platform" },
    { name: "Microsoft Azure", description: "Robust enterprise hosting and AD security services.", badge: "Cloud Platform" },
    { name: "Docker & Kubernetes", description: "Container management and scalable cluster routing.", badge: "DevOps" },
    { name: "GitHub Actions", description: "Automated test integration and code delivery pipelines.", badge: "CI/CD" },
  ],
};

export default function TechnologiesPage() {
  const [activeTab, setActiveTab] = useState<string>("frontend");

  const tabs = [
    { id: "frontend", label: "Frontend" },
    { id: "backend", label: "Backend" },
    { id: "databases", label: "Databases" },
    { id: "mobile", label: "Mobile Apps" },
    { id: "ai_ml", label: "AI & ML" },
    { id: "cloud", label: "Cloud & DevOps" },
  ];

  return (
    <>
      <Seo
        title="Our Tech Stack – YS Technology"
        description="Explore the state-of-the-art technologies we use to design and build world-class applications."
      />
      <section className="py-20 relative overflow-hidden">
        {/* Background glow */}
        <div className="glow-blob bg-indigo-500 w-[500px] h-[500px] top-10 left-10" />

        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-black mb-4">
              Our{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Technology Stack
              </span>
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
              We leverage modern, verified, and high-performance frameworks to build systems designed to scale seamlessly.
            </p>
          </div>

          {/* Navigation Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12 border-b border-slate-200/60 dark:border-slate-800 pb-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-xl px-6 py-2.5 text-sm font-bold transition-all duration-300 ${
                  activeTab === tab.id
                    ? "bg-primary text-white shadow-lg shadow-indigo-500/20"
                    : "bg-white hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-800/80"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Grid display */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {techData[activeTab].map((tech) => (
              <div
                key={tech.name}
                className="glass-panel interactive-card rounded-3xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-slate-800 dark:text-white">
                      {tech.name}
                    </h3>
                    <span className="rounded-full bg-primary-50 dark:bg-slate-900 border border-primary-100 dark:border-slate-800 text-xs font-bold text-primary dark:text-accent px-3 py-1">
                      {tech.badge}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                    {tech.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
