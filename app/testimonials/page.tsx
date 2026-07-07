// app/testimonials/page.tsx
"use client";

import { useState } from "react";
import Seo from "@/utils/seo";
import PageBanner from "@/components/PageBanner";
import ScrollReveal from "@/components/ScrollReveal";
import { StarIcon } from "@heroicons/react/20/solid";
import { ChatBubbleLeftRightIcon } from "@heroicons/react/24/outline";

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

const avatarGradients = [
  "from-blue-500 to-indigo-600",
  "from-violet-500 to-purple-600",
  "from-orange-500 to-amber-500",
  "from-rose-500 to-pink-600",
  "from-green-500 to-emerald-600",
];

const categoryFilters = [
  { id: "all",         label: "All Reviews" },
  { id: "development", label: "Software & Web" },
  { id: "marketing",   label: "SEO & PPC" },
  { id: "ai",          label: "AI & ML" },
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

      <PageBanner
        title="Client Reviews & Success"
        accentWord="Reviews & Success"
        subtitle="Read how we assist clients worldwide to automate their operations and rank in global markets."
        breadcrumbs={[{ label: "Testimonials" }]}
      />

      <section className="py-20 bg-white dark:bg-navy">
        <div className="max-w-5xl mx-auto px-6">
          {/* Filters */}
          <ScrollReveal>
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {categoryFilters.map((filt) => (
                <button
                  key={filt.id}
                  onClick={() => setActiveFilter(filt.id)}
                  className={`rounded-full px-5 py-2 text-sm font-bold transition-all duration-300 border ${
                    activeFilter === filt.id
                      ? "bg-gradient-to-r from-primary to-accent text-white border-transparent shadow-brand-sm"
                      : "border-slate-200 dark:border-white/8 bg-white dark:bg-white/3 text-slate-600 dark:text-slate-400 hover:border-primary/25 hover:text-primary dark:hover:text-accent"
                  }`}
                >
                  {filt.label}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Testimonial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((t, i) => {
              const gradient = avatarGradients[i % avatarGradients.length];
              return (
                <ScrollReveal key={t.name} delay={i * 80} direction="up">
                  <div className="group flex flex-col justify-between h-full p-7 rounded-2xl border border-slate-100 dark:border-white/6 bg-white dark:bg-navy-800 hover:border-primary/20 hover:shadow-brand-md transition-all duration-300">
                    {/* Quote icon */}
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="flex gap-1">
                          {Array.from({ length: t.rating }).map((_, j) => (
                            <StarIcon key={j} className="h-4 w-4 text-amber-400" />
                          ))}
                        </div>
                        <ChatBubbleLeftRightIcon className="h-6 w-6 text-primary/20 dark:text-accent/20" />
                      </div>
                      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 mb-6 italic">
                        "{t.quote}"
                      </p>
                    </div>

                    {/* Author row */}
                    <div className="flex items-center gap-3 pt-5 border-t border-slate-100 dark:border-white/5">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white font-black text-base shrink-0`}>
                        {t.name[0]}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">{t.name}</p>
                        <p className="text-xs text-slate-400">
                          {t.role}, <span className="text-primary dark:text-accent font-semibold">{t.company}</span>
                        </p>
                      </div>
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
