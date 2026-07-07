// app/faq/page.tsx
"use client";

import { useState } from "react";
import Seo from "@/utils/seo";
import PageBanner from "@/components/PageBanner";
import ScrollReveal from "@/components/ScrollReveal";
import { faqs } from "@/data/faq";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

const categoryColors: Record<string, string> = {
  general:  "from-blue-500 to-indigo-600",
  services: "from-violet-500 to-purple-600",
  pricing:  "from-green-500 to-emerald-600",
  hiring:   "from-cyan-500 to-teal-600",
};

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  const categories = [
    { id: "general",  label: "General Questions",  emoji: "💬" },
    { id: "services", label: "Our Services",        emoji: "⚙️" },
    { id: "pricing",  label: "Pricing & Billing",   emoji: "💰" },
    { id: "hiring",   label: "Dedicated Hiring",    emoji: "👨‍💻" },
  ];

  return (
    <>
      <Seo
        title="Frequently Asked Questions – YS Technology"
        description="Browse answer files detailing service scopes, onboarding timelines, billing arrangements, and security audits."
      />

      <PageBanner
        title="Frequently Asked Questions"
        accentWord="Questions"
        subtitle="Find instant answers regarding our technical capabilities, pricing options, and remote team setup."
        breadcrumbs={[{ label: "FAQ" }]}
      />

      <section className="py-20 bg-white dark:bg-navy">
        <div className="max-w-4xl mx-auto px-6">
          <div className="space-y-14">
            {categories.map((cat) => {
              const catFaqs = faqs.filter((f) => f.category === cat.id);
              if (catFaqs.length === 0) return null;
              const color = categoryColors[cat.id] || "from-slate-500 to-slate-700";

              return (
                <ScrollReveal key={cat.id}>
                  <div className="space-y-3">
                    {/* Category heading */}
                    <div className="flex items-center gap-3 mb-5">
                      <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-lg`}>
                        {cat.emoji}
                      </div>
                      <h2 className="text-xl font-black text-slate-900 dark:text-white">{cat.label}</h2>
                      <div className="flex-1 h-px bg-slate-100 dark:bg-white/5" />
                    </div>

                    {catFaqs.map((faq) => {
                      const absoluteIndex = faqs.findIndex((f) => f.question === faq.question);
                      const isOpen = openIndex === absoluteIndex;

                      return (
                        <div key={faq.question}
                          className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                            isOpen
                              ? "border-primary/30 dark:border-accent/20 shadow-brand-sm bg-white dark:bg-navy-800"
                              : "border-slate-100 dark:border-white/6 bg-white dark:bg-navy-800 hover:border-primary/15"
                          }`}>
                          <button
                            onClick={() => toggleFAQ(absoluteIndex)}
                            className="w-full flex items-center justify-between text-left p-6 font-bold text-slate-800 dark:text-white gap-4">
                            <span className="text-sm md:text-base leading-snug">{faq.question}</span>
                            <ChevronDownIcon
                              className={`h-5 w-5 shrink-0 transition-all duration-300 ${
                                isOpen ? "rotate-180 text-primary dark:text-accent" : "text-slate-400"
                              }`}
                            />
                          </button>
                          {isOpen && (
                            <div className="px-6 pb-6 text-sm leading-relaxed text-slate-500 dark:text-slate-400 border-t border-slate-100/60 dark:border-white/5 pt-4">
                              {faq.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <ScrollReveal>
            <div className="mt-16 rounded-2xl p-8 text-center border border-primary/20 dark:border-accent/10 bg-gradient-to-br from-primary/5 to-accent/5">
              <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-3">
                Still Have <span className="gradient-text">Questions?</span>
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 max-w-md mx-auto">
                Our technical consultants are available to answer any specific questions about your project requirements.
              </p>
              <Link href="/contact" className="btn-primary inline-flex text-sm">
                Talk to an Expert
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
