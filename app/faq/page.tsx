// app/faq/page.tsx
"use client";

import { useState } from "react";
import Seo from "@/utils/seo";
import { faqs } from "@/data/faq";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  const categories = [
    { id: "general", label: "General Questions" },
    { id: "services", label: "Our Services" },
    { id: "pricing", label: "Pricing & Billing" },
    { id: "hiring", label: "Dedicated Hiring" },
  ];

  return (
    <>
      <Seo
        title="Frequently Asked Questions – YS Technology"
        description="Browse answer files detailing service scopes, onboarding timelines, billing arrangements, and security audits."
      />
      <section className="py-20 relative overflow-hidden">
        {/* Glow blob */}
        <div className="glow-blob bg-indigo-500 w-[500px] h-[500px] top-10 left-10" />

        <div className="container mx-auto px-4 max-w-4xl relative z-10">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-black mb-4">
              Frequently Asked{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Questions
              </span>
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
              Find instant answers to questions regarding our technical capabilities, pricing options, and remote team setup.
            </p>
          </div>

          {/* Grouped Accordions */}
          <div className="space-y-12">
            {categories.map((cat) => {
              const catFaqs = faqs.filter((f) => f.category === cat.id);
              if (catFaqs.length === 0) return null;

              return (
                <div key={cat.id} className="space-y-4">
                  <h2 className="text-xl font-extrabold uppercase tracking-wider text-slate-400 border-b border-slate-200/60 dark:border-slate-800 pb-2 mb-4">
                    {cat.label}
                  </h2>
                  <div className="space-y-3">
                    {catFaqs.map((faq, index) => {
                      const absoluteIndex = faqs.findIndex(
                        (f) => f.question === faq.question
                      );
                      const isOpen = openIndex === absoluteIndex;

                      return (
                        <div
                          key={faq.question}
                          className="glass-panel rounded-2xl border border-slate-200/60 dark:border-slate-800 overflow-hidden transition-all duration-300"
                        >
                          <button
                            onClick={() => toggleFAQ(absoluteIndex)}
                            className="w-full flex items-center justify-between text-left p-6 font-bold text-slate-800 dark:text-white"
                          >
                            <span>{faq.question}</span>
                            <ChevronDownIcon
                              className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-300 ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                          {isOpen && (
                            <div className="px-6 pb-6 text-sm leading-relaxed text-slate-500 dark:text-slate-400 border-t border-slate-100/50 dark:border-slate-800/50 pt-4 animate-in fade-in duration-300">
                              {faq.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
