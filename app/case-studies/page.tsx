// app/case-studies/page.tsx
"use client";

import Seo from "@/utils/seo";
import PageBanner from "@/components/PageBanner";
import ScrollReveal from "@/components/ScrollReveal";
import { caseStudies } from "@/data/case-studies";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/20/solid";
import { TrophyIcon, ChartBarIcon } from "@heroicons/react/24/outline";

// Derive gradient color and label from slug since CaseStudy type has no industry field
const slugColorMap: Record<string, string> = {
  "ecommerce-platform-growth":       "from-amber-500 to-orange-500",
  "healthcare-telemetry-dashboard":  "from-rose-500 to-pink-600",
};

const slugLabelMap: Record<string, string> = {
  "ecommerce-platform-growth":       "E-Commerce",
  "healthcare-telemetry-dashboard":  "Healthcare",
};

export default function CaseStudies() {
  return (
    <>
      <Seo
        title="Case Studies – YS Technology"
        description="Detailed success stories showcasing our problem-solving expertise across industries."
      />

      <PageBanner
        title="Our Case Studies"
        accentWord="Case Studies"
        subtitle="Detailed success stories showcasing our problem-solving expertise and measurable results across industries."
        breadcrumbs={[{ label: "Case Studies" }]}
      />

      <section className="py-20 bg-white dark:bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="tag-badge mb-4 inline-flex">Success Stories</span>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white">
                Real Results, Real <span className="gradient-text">Impact</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {caseStudies.map((cs, i) => {
              const color = slugColorMap[cs.slug] || "from-slate-500 to-slate-700";
              const label = slugLabelMap[cs.slug] || "Case Study";
              return (
                <ScrollReveal key={cs.slug} delay={i * 80} direction="up">
                  <Link href={`/case-studies/${cs.slug}`}
                    className="group flex flex-col h-full rounded-2xl border border-slate-100 dark:border-white/6 bg-white dark:bg-navy-800 overflow-hidden hover:border-primary/20 hover:shadow-brand-lg hover:-translate-y-1 transition-all duration-300">

                    {/* Colored top bar */}
                    <div className={`h-1.5 w-full bg-gradient-to-r ${color} group-hover:h-2 transition-all duration-300`} />

                    <div className="p-7 flex flex-col flex-1">
                      {/* Header row */}
                      <div className="flex items-center gap-3 mb-5">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-white shadow-sm group-hover:scale-110 transition-transform`}>
                          <TrophyIcon className="h-5 w-5" />
                        </div>
                        <span className="tag-badge">{label}</span>
                        <ArrowRightIcon className="h-4 w-4 text-slate-300 dark:text-slate-600 opacity-0 group-hover:opacity-100 ml-auto transition-opacity" />
                      </div>

                      <h3 className="text-xl font-black text-slate-900 dark:text-white mb-3 group-hover:text-primary dark:group-hover:text-accent transition-colors leading-snug">
                        {cs.title}
                      </h3>

                      {/* Problem statement (cs.problem exists on CaseStudy type) */}
                      <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4 line-clamp-2">
                        <span className="font-semibold text-slate-700 dark:text-slate-300">Challenge: </span>{cs.problem}
                      </p>

                      <div className="mt-auto pt-5 border-t border-slate-100 dark:border-white/5 flex items-center gap-2">
                        <ChartBarIcon className="h-4 w-4 text-green-500 shrink-0" />
                        <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 line-clamp-1">{cs.result}</p>
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
