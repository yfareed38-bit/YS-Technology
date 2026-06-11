// app/testimonials/page.tsx
"use client";

import { useState } from "react";
import Seo from "@/utils/seo";
import { StarIcon } from "@heroicons/react/20/solid";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  category: "development" | "marketing" | "ai" | "general";
  quote: string;
  rating: number;
}

const testimonialsData: Testimonial[] = [
  {
    name: "Robert Chen",
    role: "CTO",
    company: "RetailCo",
    category: "development",
    quote: "YS Technology delivered our high-throughput marketplace dashboard faster than we thought possible. Their server-side rendering setup cut our mobile bounce rate in half.",
    rating: 5,
  },
  {
    name: "Dr. Amanda Lee",
    role: "Head of Operations",
    company: "MedHealth Diagnostics",
    category: "development",
    quote: "The real-time telemetry dashboard integrates directly with our clinic systems. It is simple to use and has improved clinician routing times significantly.",
    rating: 5,
  },
  {
    name: "Marcus Aurelius",
    role: "Founder",
    company: "The Daily Bread",
    category: "marketing",
    quote: "Thanks to their technical SEO audit and local search integration, our delivery orders rose by 240%. We now dominate local search maps for bread and organic items.",
    rating: 5,
  },
  {
    name: "Sanjay Patel",
    role: "Director of IT",
    company: "SupportFlow",
    category: "ai",
    quote: "Their RAG model categorizes 8,000 daily tickets with 94% accuracy. Our support agents now focus solely on high-value escalations instead of sorting tickets manually.",
    rating: 5,
  },
  {
    name: "Emma Watson",
    role: "Marketing Manager",
    company: "Spark Digital",
    category: "marketing",
    quote: "Our Google Ads CTR grew from 1.8% to 5.4% inside two months under their optimization desk. Their budget management is extremely transparent and reporting is weekly.",
    rating: 5,
  },
];

export default function TestimonialsPage() {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filtered = activeFilter === "all"
    ? testimonialsData
    : testimonialsData.filter((t) => t.category === activeFilter);

  return (
    <>
      <Seo
        title="Client Reviews & Testimonials – YS Technology"
        description="Read real client testimonials and performance ratings detailing custom software and SEO campaigns."
      />
      <section className="py-20 relative overflow-hidden">
        {/* Backdrop glow */}
        <div className="glow-blob bg-indigo-500 w-[500px] h-[500px] bottom-10 right-10" />

        <div className="container mx-auto px-4 max-w-5xl relative z-10">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-black mb-4">
              Client{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Reviews & Success
              </span>
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
              Read how we assist clients worldwide to automate their operations and rank in global markets.
            </p>
          </div>

          {/* Filtering buttons */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {[
              { id: "all", label: "All Reviews" },
              { id: "development", label: "Software & Web" },
              { id: "marketing", label: "SEO & PPC" },
              { id: "ai", label: "AI & ML" },
            ].map((filt) => (
              <button
                key={filt.id}
                onClick={() => setActiveFilter(filt.id)}
                className={`rounded-full px-5 py-2 text-xs font-extrabold tracking-wider uppercase transition duration-300 ${
                  activeFilter === filt.id
                    ? "bg-slate-800 dark:bg-white text-white dark:text-slate-900 shadow-md"
                    : "bg-white hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-850 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-800"
                }`}
              >
                {filt.label}
              </button>
            ))}
          </div>

          {/* Grid display */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((t) => (
              <div
                key={t.name}
                className="glass-panel rounded-3xl p-8 border border-slate-200/60 dark:border-slate-800 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <StarIcon key={i} className="h-5 w-5 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed italic text-slate-600 dark:text-slate-300 mb-6">
                    “{t.quote}”
                  </p>
                </div>
                <div className="flex items-center gap-3 border-t border-slate-200/60 dark:border-slate-800/80 pt-4">
                  <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center font-black text-slate-500">
                    {t.name[0]}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-white">{t.name}</h4>
                    <p className="text-xs text-slate-400">
                      {t.role}, <span className="text-primary dark:text-accent font-semibold">{t.company}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
