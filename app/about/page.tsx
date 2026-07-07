// app/about/page.tsx
"use client";

import Seo from "@/utils/seo";
import PageBanner from "@/components/PageBanner";
import ScrollReveal from "@/components/ScrollReveal";
import AnimatedCounter from "@/components/AnimatedCounter";
import { initiatives } from "@/data/initiatives";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/20/solid";
import {
  SparklesIcon,
  ShieldCheckIcon,
  ChatBubbleBottomCenterTextIcon,
  BuildingOffice2Icon,
} from "@heroicons/react/24/outline";

export default function AboutPage() {
  const timeline = [
    { year: "2014", title: "Inception", desc: "Started as a boutique web design firm with 3 engineers in Pakistan.", color: "#3b5af6" },
    { year: "2018", title: "Regional Growth", desc: "Expanded to include mobile apps and technical SEO consultancy, scaling to 20 staff.", color: "#0ea5e9" },
    { year: "2022", title: "Global Expansion", desc: "Opened remote operations serving clients in US, UK, Australia, and GCC.", color: "#8b5cf6" },
    { year: "2026", title: "AI & Innovation", desc: "50+ senior developers, AI experts, and SEO professionals delivering state-of-the-art platforms.", color: "#f43f5e" },
  ];

  const values = [
    { title: "Transparency", desc: "Weekly code push verification and flat-rate estimating to build customer trust.", icon: <ChatBubbleBottomCenterTextIcon className="h-6 w-6" />, color: "from-blue-500 to-indigo-600" },
    { title: "Quality Assurance", desc: "Rigorous automation testing integrated directly inside standard build pipelines.", icon: <ShieldCheckIcon className="h-6 w-6" />, color: "from-green-500 to-emerald-600" },
    { title: "Continuous Innovation", desc: "Training teams monthly in emerging AI architectures, Next.js releases, and smart contracts.", icon: <SparklesIcon className="h-6 w-6" />, color: "from-violet-500 to-purple-600" },
  ];

  const teamStats = [
    { value: 50, suffix: "+", label: "Engineers" },
    { value: 30, suffix: "+", label: "Countries" },
    { value: 12, suffix: "+", label: "Years" },
    { value: 98, suffix: "%", label: "Satisfaction" },
  ];

  return (
    <>
      <Seo
        title="About Us & Our Initiatives – YS Technology"
        description="Learn about our team's mission, values, engineering growth timeline, and social CSR projects since 2014."
      />

      <PageBanner
        title="About YS Technology"
        accentWord="YS Technology"
        subtitle="Since 2014, building digital excellence across 30+ countries with an AI-first mindset and world-class engineering teams."
        breadcrumbs={[{ label: "About" }]}
      />

      {/* ── Story Section ── */}
      <section className="py-20 bg-white dark:bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <ScrollReveal direction="left">
              <span className="tag-badge mb-5 inline-flex">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-6 leading-tight">
                Our Slogan:<br /><span className="gradient-text">You Win, We Win</span>
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-4">
                We believe that software is a vehicle for commercial growth, not just an aesthetic expense. Every system we deploy is optimized for speed, security, and search indexing to ensure you capture and convert market demand.
              </p>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-8">
                Our global engineering desk handles development, quality testing, and cloud infrastructure, while our marketing division optimizes client positioning across search directories worldwide.
              </p>
              <Link href="/contact" className="btn-primary inline-flex text-sm">
                Start a Conversation
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="space-y-5">
                {/* Mission card */}
                <div className="rounded-2xl p-7 border border-slate-100 dark:border-white/6 bg-slate-50 dark:bg-navy-800">
                  <BuildingOffice2Icon className="h-10 w-10 text-primary dark:text-accent mb-4" />
                  <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2">Our Mission</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    To bridge the gap between technical design and target audiences by deploying compliant, secure, and beautiful code that drives long-term revenue growth.
                  </p>
                </div>
                {/* Team stats grid */}
                <div className="grid grid-cols-2 gap-4">
                  {teamStats.map((st, i) => (
                    <div key={st.label} className="rounded-2xl p-5 border border-slate-100 dark:border-white/6 bg-white dark:bg-navy-800 text-center">
                      <div className="text-3xl font-black gradient-text mb-1">
                        <AnimatedCounter target={st.value} suffix={st.suffix} />
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider">{st.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── Timeline (dark) ── */}
      <section className="py-20 relative overflow-hidden"
        style={{ background: "linear-gradient(145deg, #04080f 0%, #060c1a 50%, #081122 100%)" }}>
        <div className="absolute inset-0 bg-dot-grid opacity-20 pointer-events-none" />
        <div className="absolute left-1/4 top-0 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, hsl(230,75%,55%), transparent 70%)", filter: "blur(90px)", opacity: 0.1 }} />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-14">
              <span className="tag-badge mb-4 inline-flex">Our Journey</span>
              <h2 className="text-3xl md:text-4xl font-black text-white">Timeline of <span className="gradient-text">Growth</span></h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {timeline.map((item, i) => (
              <ScrollReveal key={item.year} delay={i * 100} direction="up">
                <div className="glass-dark rounded-2xl p-7 border border-white/6 h-full relative">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-white font-black text-sm"
                    style={{ background: `linear-gradient(135deg, ${item.color}, ${item.color}88)` }}>
                    {item.year.slice(2)}
                  </div>
                  <span className="text-2xl font-black gradient-text">{item.year}</span>
                  <h3 className="text-lg font-bold text-white mt-2 mb-2">{item.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Core Values ── */}
      <section className="py-20 bg-white dark:bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-14">
              <span className="tag-badge mb-4 inline-flex">What Drives Us</span>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white">
                Our Core <span className="gradient-text">Values</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 100}>
                <div className="service-card group h-full">
                  <div className="service-card-accent" />
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${v.color} text-white shadow-md mb-5`}>
                    {v.icon}
                  </div>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white mb-3">{v.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CSR Initiatives (dark) ── */}
      <section className="py-20 bg-slate-50 dark:bg-[#060c1a]" id="initiatives">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-14">
              <span className="tag-badge mb-4 inline-flex">Corporate Responsibility</span>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white">
                CSR & Social <span className="gradient-text">Initiatives</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="space-y-6">
            {initiatives.map((init, i) => (
              <ScrollReveal key={init.slug} delay={i * 100}>
                <div className="service-card flex flex-col md:flex-row gap-6 items-start group">
                  <div className="service-card-accent" />
                  <div className="md:w-1/3 shrink-0">
                    <span className="tag-badge mb-3 inline-flex">{init.impact}</span>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-3">{init.title}</h3>
                  </div>
                  <div className="md:w-2/3">
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{init.details}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
