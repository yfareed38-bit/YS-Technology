// app/industries/page.tsx
"use client";

import { industries } from "@/data/industries";
import Seo from "@/utils/seo";
import PageBanner from "@/components/PageBanner";
import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/20/solid";
import {
  HeartIcon,
  CreditCardIcon,
  HomeIcon,
  ShoppingCartIcon,
  AcademicCapIcon,
  TruckIcon,
  WrenchIcon,
} from "@heroicons/react/24/outline";

const industryConfig: Record<string, { icon: React.ReactNode; gradient: string; stat: string; statLabel: string }> = {
  healthcare:    { icon: <HeartIcon className="h-6 w-6" />,         gradient: "from-rose-500 to-pink-600",     stat: "40+",  statLabel: "Health Projects" },
  fintech:       { icon: <CreditCardIcon className="h-6 w-6" />,    gradient: "from-blue-500 to-indigo-600",   stat: "25+",  statLabel: "FinTech Systems" },
  "real-estate": { icon: <HomeIcon className="h-6 w-6" />,          gradient: "from-amber-500 to-orange-500",  stat: "15+",  statLabel: "Property Platforms" },
  ecommerce:     { icon: <ShoppingCartIcon className="h-6 w-6" />,  gradient: "from-green-500 to-emerald-600", stat: "60+",  statLabel: "Commerce Stores" },
  education:     { icon: <AcademicCapIcon className="h-6 w-6" />,   gradient: "from-violet-500 to-purple-600", stat: "20+",  statLabel: "EdTech Platforms" },
  logistics:     { icon: <TruckIcon className="h-6 w-6" />,         gradient: "from-cyan-500 to-teal-600",     stat: "10+",  statLabel: "Fleet Systems" },
  automotive:    { icon: <WrenchIcon className="h-6 w-6" />,        gradient: "from-slate-500 to-slate-700",   stat: "8+",   statLabel: "Auto Platforms" },
};

export default function IndustriesPage() {
  return (
    <>
      <Seo
        title="Industries We Serve – YS Technology"
        description="Explore custom software development and digital marketing solutions tailored for Healthcare, FinTech, E-Commerce, and Education."
      />

      <PageBanner
        title="Industries We Serve"
        accentWord="Industries"
        subtitle="We design specialized software platforms engineered to automate processes and ensure compliance across every major sector."
        breadcrumbs={[{ label: "Industries" }]}
      />

      <section className="py-20 bg-white dark:bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="tag-badge mb-4 inline-flex">Sector Expertise</span>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white">
                7 Industries, <span className="gradient-text">One Trusted Partner</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind, i) => {
              const config = industryConfig[ind.slug] || {
                icon: <HomeIcon className="h-6 w-6" />,
                gradient: "from-slate-500 to-slate-600",
                stat: "10+",
                statLabel: "Projects",
              };
              return (
                <ScrollReveal key={ind.slug} delay={i * 80} direction="up">
                  <div className="group relative overflow-hidden rounded-2xl border border-slate-100 dark:border-white/6 bg-white dark:bg-navy-800 hover:border-primary/20 hover:shadow-brand-lg hover:-translate-y-1 transition-all duration-300 h-full">
                    {/* Top gradient bar */}
                    <div className={`h-1 w-full bg-gradient-to-r ${config.gradient}`} />
                    {/* Hover background glow */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${config.gradient} opacity-0 group-hover:opacity-[0.04] transition-opacity duration-300 pointer-events-none`} />

                    <div className="p-7 relative z-10">
                      <div className="flex items-center justify-between mb-5">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${config.gradient} flex items-center justify-center text-white shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                          {config.icon}
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-black gradient-text">{config.stat}</p>
                          <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wide">{config.statLabel}</p>
                        </div>
                      </div>

                      <h3 className="text-xl font-black text-slate-900 dark:text-white mb-3 group-hover:text-primary dark:group-hover:text-accent transition-colors">
                        {ind.name}
                      </h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-5">{ind.description}</p>

                      <Link href="/contact"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-primary dark:text-accent opacity-0 group-hover:opacity-100 transition-all duration-300 hover:gap-2.5">
                        Start a Project <ArrowRightIcon className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dark CTA section */}
      <section className="py-20 relative overflow-hidden"
        style={{ background: "linear-gradient(145deg, #04080f 0%, #060c1a 50%, #081122 100%)" }}>
        <div className="absolute inset-0 bg-dot-grid opacity-20 pointer-events-none" />
        <div className="absolute left-1/3 top-0 w-80 h-80 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, hsl(230,75%,55%), transparent 70%)", filter: "blur(90px)", opacity: 0.12 }} />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <ScrollReveal>
            <span className="tag-badge mb-4 inline-flex">Your Industry</span>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              Don't See Your <span className="gradient-text">Industry?</span>
            </h2>
            <p className="text-slate-400 mb-8 max-w-xl mx-auto">
              Our custom development team works across any vertical. Tell us your domain and we'll architect a bespoke solution.
            </p>
            <Link href="/contact" className="btn-primary inline-flex text-sm">
              Discuss Your Industry <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
