// app/services/page.tsx
"use client";

import Seo from "@/utils/seo";
import PageBanner from "@/components/PageBanner";
import ScrollReveal from "@/components/ScrollReveal";
import AnimatedCounter from "@/components/AnimatedCounter";
import ServicesGrid from "@/components/ServicesGrid";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/20/solid";

const stats = [
  { value: 40, suffix: "+", label: "Services Offered" },
  { value: 100, suffix: "+", label: "Projects Delivered" },
  { value: 12, suffix: "+", label: "Years Experience" },
  { value: 50, suffix: "+", label: "Expert Developers" },
];

export default function ServicesPage() {
  return (
    <>
      <Seo
        title="Our Services – YS Technology"
        description="Explore our full range of technology services — web & mobile development, AI solutions, on-demand app platforms, eCommerce, and dedicated hire-developer services."
      />

      <PageBanner
        title="Everything Your Business Needs"
        accentWord="Business Needs"
        subtitle="From custom software development and AI solutions to on-demand app platforms and dedicated developer hiring — we cover every technology need under one roof."
        breadcrumbs={[{ label: "Services" }]}
      />

      {/* Stats Row */}
      <section className="py-14 bg-white dark:bg-navy border-b border-slate-100 dark:border-white/5">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 80}>
                <div className="text-center p-6 rounded-2xl border border-slate-100 dark:border-white/6 bg-white dark:bg-navy-800">
                  <p className="text-4xl font-black gradient-text mb-1">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{stat.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white dark:bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="tag-badge mb-4 inline-flex">Complete Technology Services</span>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white">
                Browse Our <span className="gradient-text">Service Catalogue</span>
              </h2>
            </div>
          </ScrollReveal>
          <ServicesGrid />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #3b5af6 0%, #0ea5e9 100%)" }}>
        <div className="absolute inset-0 bg-dot-grid opacity-10 pointer-events-none" />
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/10 blur-3xl" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Don't See What You Need?</h2>
            <p className="text-white/80 mb-8 text-lg">
              We build custom solutions. Tell us your requirements and we'll design the perfect technology strategy for your business.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact"
                className="rounded-xl bg-white text-slate-900 py-3.5 px-8 text-sm font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all inline-flex items-center gap-2">
                Get a Custom Quote <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link href="/portfolio"
                className="rounded-xl bg-white/15 border border-white/30 backdrop-blur text-white py-3.5 px-8 text-sm font-bold hover:bg-white/25 transition">
                View Our Portfolio
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
