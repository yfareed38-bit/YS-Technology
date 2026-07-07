// app/technologies/page.tsx
"use client";

import { useState } from "react";
import Seo from "@/utils/seo";
import PageBanner from "@/components/PageBanner";
import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/20/solid";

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
    { name: "Hugging Face", description: "Open-source AI model hub for NLP and vision models.", badge: "Model Hub" },
  ],
  cloud: [
    { name: "Amazon Web Services (AWS)", description: "Global secure cloud storage, compute & networking.", badge: "Cloud Platform" },
    { name: "Microsoft Azure", description: "Robust enterprise hosting and AD security services.", badge: "Cloud Platform" },
    { name: "Docker & Kubernetes", description: "Container management and scalable cluster routing.", badge: "DevOps" },
    { name: "GitHub Actions", description: "Automated test integration and code delivery pipelines.", badge: "CI/CD" },
  ],
};

const tabConfig: Record<string, { gradient: string; emoji: string }> = {
  frontend:  { gradient: "from-blue-500 to-indigo-600",  emoji: "🖥️" },
  backend:   { gradient: "from-green-500 to-emerald-600",emoji: "⚙️" },
  databases: { gradient: "from-orange-500 to-amber-500", emoji: "🗄️" },
  mobile:    { gradient: "from-rose-500 to-pink-600",    emoji: "📱" },
  ai_ml:     { gradient: "from-violet-500 to-purple-600",emoji: "🤖" },
  cloud:     { gradient: "from-cyan-500 to-teal-600",    emoji: "☁️" },
};

const tabs = [
  { id: "frontend",  label: "Frontend" },
  { id: "backend",   label: "Backend" },
  { id: "databases", label: "Databases" },
  { id: "mobile",    label: "Mobile Apps" },
  { id: "ai_ml",     label: "AI & ML" },
  { id: "cloud",     label: "Cloud & DevOps" },
];

export default function TechnologiesPage() {
  const [activeTab, setActiveTab] = useState<string>("frontend");
  const config = tabConfig[activeTab];

  return (
    <>
      <Seo
        title="Our Tech Stack – YS Technology"
        description="Explore the state-of-the-art technologies we use to design and build world-class applications."
      />

      <PageBanner
        title="Our Technology Stack"
        accentWord="Technology Stack"
        subtitle="We leverage modern, verified, and high-performance frameworks to build systems designed to scale seamlessly."
        breadcrumbs={[{ label: "Technologies" }]}
      />

      <section className="py-20 bg-white dark:bg-navy">
        <div className="max-w-6xl mx-auto px-6">
          {/* Tab Navigation */}
          <ScrollReveal>
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 rounded-full px-5 py-2 text-sm font-bold transition-all duration-300 border ${
                    activeTab === tab.id
                      ? "bg-gradient-to-r from-primary to-accent text-white border-transparent shadow-brand-sm"
                      : "border-slate-200 dark:border-white/8 bg-white dark:bg-white/3 text-slate-600 dark:text-slate-400 hover:border-primary/25 hover:text-primary dark:hover:text-accent"
                  }`}
                >
                  <span>{tabConfig[tab.id].emoji}</span>
                  {tab.label}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Active category header */}
          <ScrollReveal>
            <div className="flex items-center gap-3 mb-7">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${config.gradient} flex items-center justify-center text-xl`}>
                {config.emoji}
              </div>
              <div>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                  {tabs.find((t) => t.id === activeTab)?.label}
                </h2>
                <p className="text-xs text-slate-400 font-semibold">{techData[activeTab].length} Technologies</p>
              </div>
            </div>
          </ScrollReveal>

          {/* Tech Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5" key={activeTab}>
            {techData[activeTab].map((tech, i) => (
              <ScrollReveal key={tech.name} delay={i * 70} direction="up">
                <div className="group flex items-start gap-4 p-6 rounded-2xl border border-slate-100 dark:border-white/6 bg-white dark:bg-navy-800 hover:border-primary/20 hover:shadow-brand-md transition-all duration-300">
                  {/* Gradient dot */}
                  <div className={`w-2.5 h-2.5 rounded-full bg-gradient-to-br ${config.gradient} shrink-0 mt-2 group-hover:scale-150 transition-transform duration-300`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="text-lg font-black text-slate-900 dark:text-white group-hover:text-primary dark:group-hover:text-accent transition-colors truncate">
                        {tech.name}
                      </h3>
                      <span className="shrink-0 tag-badge text-[10px]">{tech.badge}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">{tech.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Bottom CTA */}
          <ScrollReveal>
            <div className="mt-14 flex flex-col sm:flex-row gap-4 items-center justify-between p-7 rounded-2xl border border-primary/20 dark:border-accent/10 bg-gradient-to-br from-primary/5 to-accent/5">
              <div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1">Ready to Build with Our Stack?</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">Our engineers are ready to architect your next high-performance solution.</p>
              </div>
              <Link href="/contact" className="btn-primary shrink-0 text-sm whitespace-nowrap">
                Start a Project <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
