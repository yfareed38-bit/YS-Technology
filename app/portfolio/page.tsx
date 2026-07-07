// app/portfolio/page.tsx
"use client";

import { useState } from "react";
import Seo from "@/utils/seo";
import PageBanner from "@/components/PageBanner";
import ScrollReveal from "@/components/ScrollReveal";
import { portfolio } from "@/data/portfolio";
import { ArrowUpRightIcon } from "@heroicons/react/20/solid";
import { BriefcaseIcon } from "@heroicons/react/24/outline";

const industryColors: Record<string, string> = {
  "E‑Commerce":  "from-amber-500 to-orange-500",
  "FinTech":     "from-blue-500 to-indigo-600",
  "Healthcare":  "from-rose-500 to-pink-600",
  "SaaS":        "from-violet-500 to-purple-600",
};

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const categories = [
    { id: "all",       label: "All Work" },
    { id: "E‑Commerce",label: "E-Commerce" },
    { id: "FinTech",   label: "FinTech" },
    { id: "Healthcare",label: "Healthcare" },
    { id: "SaaS",      label: "SaaS" },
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

      <PageBanner
        title="Featured Case Studies"
        accentWord="Case Studies"
        subtitle="Explore successful systems launched for startups and enterprise clients globally across 7 industries."
        breadcrumbs={[{ label: "Portfolio" }]}
      />

      <section className="py-20 bg-white dark:bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          {/* Filters */}
          <ScrollReveal>
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveFilter(cat.id)}
                  className={`rounded-full px-5 py-2 text-sm font-bold transition-all duration-300 border ${
                    activeFilter === cat.id
                      ? "bg-gradient-to-r from-primary to-accent text-white border-transparent shadow-brand-sm"
                      : "border-slate-200 dark:border-white/8 bg-white dark:bg-white/3 text-slate-600 dark:text-slate-400 hover:border-primary/25 hover:text-primary dark:hover:text-accent"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" key={activeFilter}>
            {filtered.map((proj, i) => {
              const color = industryColors[proj.industry] || "from-slate-500 to-slate-700";
              return (
                <ScrollReveal key={proj.id} delay={i * 80} direction="up">
                  <div className="group relative overflow-hidden rounded-2xl border border-slate-100 dark:border-white/6 bg-white dark:bg-navy-800 hover:border-primary/20 hover:shadow-brand-lg transition-all duration-300 hover:-translate-y-1">
                    {/* Colored header */}
                    <div className={`h-2 w-full bg-gradient-to-r ${color}`} />

                    <div className="p-7">
                      {/* Industry + icon row */}
                      <div className="flex items-center justify-between mb-5">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-white shadow-sm`}>
                            <BriefcaseIcon className="h-5 w-5" />
                          </div>
                          <span className="tag-badge">{proj.industry}</span>
                        </div>
                        <ArrowUpRightIcon className="h-4 w-4 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>

                      <h3 className="text-xl font-black text-slate-900 dark:text-white mb-3 group-hover:text-primary dark:group-hover:text-accent transition-colors">
                        {proj.title}
                      </h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{proj.description}</p>

                      {/* Stats row (if available) */}
                      {proj.stats && (
                        <div className="mt-5 pt-5 border-t border-slate-100 dark:border-white/5 grid grid-cols-3 gap-4">
                          {proj.stats.map((stat: any) => (
                            <div key={stat.label} className="text-center">
                              <p className="text-xl font-black gradient-text">{stat.value}</p>
                              <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">{stat.label}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
