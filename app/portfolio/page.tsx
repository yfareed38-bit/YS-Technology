// app/portfolio/page.tsx
"use client";

import { useState } from "react";
import Seo from "@/utils/seo";
import Card from "@/components/Card";
import { portfolio } from "@/data/portfolio";
import { BriefcaseIcon } from "@heroicons/react/24/outline";

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Work" },
    { id: "E‑Commerce", label: "E-Commerce" },
    { id: "FinTech", label: "FinTech" },
    { id: "Healthcare", label: "Healthcare" },
    { id: "SaaS", label: "SaaS" },
  ];

  const filtered = activeFilter === "all"
    ? portfolio
    : portfolio.filter((p) => p.industry === activeFilter);

  return (
    <>
      <Seo
        title="Our Portfolio & Projects – YS Technology"
        description="Explore case studies and corporate applications designed and built by YS Technology."
      />
      <section className="py-20 relative overflow-hidden">
        {/* Glow backdrop blob */}
        <div className="glow-blob bg-indigo-500 w-[500px] h-[500px] top-10 right-10" />

        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="text-center mb-16">
            <span className="text-xs font-black uppercase tracking-wider text-primary dark:text-accent">
              Our Success Stories
            </span>
            <h1 className="text-4xl md:text-5xl font-black mb-4">
              Featured Case{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Studies
              </span>
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
              Explore successful systems launched for startups and enterprise clients globally.
            </p>
          </div>

          {/* Filtering tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`rounded-full px-5 py-2 text-xs font-bold uppercase transition duration-300 ${
                  activeFilter === cat.id
                    ? "bg-slate-800 dark:bg-white text-white dark:text-slate-900 shadow-md"
                    : "bg-white hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-850 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-800"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Grid display */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((proj) => (
              <div key={proj.id} className="animate-in fade-in duration-300">
                <Card
                  title={proj.title}
                  description={`${proj.industry} • ${proj.description}`}
                  icon={<BriefcaseIcon className="h-6 w-6" />}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
