// app/about/page.tsx
"use client";

import Seo from "@/utils/seo";
import Card from "@/components/Card";
import { initiatives } from "@/data/initiatives";
import {
  SparklesIcon,
  ShieldCheckIcon,
  ChatBubbleBottomCenterTextIcon,
  BuildingOffice2Icon,
} from "@heroicons/react/24/outline";

export default function AboutPage() {
  const timeline = [
    { year: "2014", title: "Inception", desc: "Started as a boutique web design firm with 3 engineers in Pakistan." },
    { year: "2018", title: "Regional Growth", desc: "Expanded service desk to include mobile apps and technical SEO consultancy, scaling to 20 staff." },
    { year: "2022", title: "Global Expansion", desc: "Opened remote operations serving clients in the US, UK, Australia, and GCC." },
    { year: "2026", title: "AI & Innovation Agency", desc: "Over 50 senior developers, AI experts, and SEO professionals delivering state-of-the-art platforms." },
  ];

  const values = [
    { title: "Transparency", desc: "Weekly code push verification and flat-rate estimating to build customer trust.", icon: <ChatBubbleBottomCenterTextIcon className="h-5 w-5" /> },
    { title: "Quality Assurance", desc: "Rigorous automation testing integrated directly inside standard build pipelines.", icon: <ShieldCheckIcon className="h-5 w-5" /> },
    { title: "Continuous Innovation", desc: "Training teams monthly in emerging AI architectures, Next.js releases, and smart contracts.", icon: <SparklesIcon className="h-5 w-5" /> },
  ];

  return (
    <>
      <Seo
        title="About Us & Our Initiatives – YS Technology"
        description="Learn about our team's mission, values, engineering growth, and social CSR projects."
      />
      <section className="py-20 relative overflow-hidden">
        {/* Glow backdrop blobs */}
        <div className="glow-blob bg-indigo-500 w-[500px] h-[500px] top-10 left-10" />

        <div className="container mx-auto px-4 max-w-5xl relative z-10">
          {/* Header */}
          <div className="text-center mb-16">
            <span className="text-xs font-black uppercase tracking-wider text-primary dark:text-accent">
              Our Journey
            </span>
            <h1 className="text-4xl md:text-5xl font-black mb-4">
              Designing the{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Digital Future
              </span>
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
              Since 2014, we have helped founders scale digital systems by coupling quality code with technical marketing campaigns.
            </p>
          </div>

          {/* Detailed Story */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 items-center">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-6">
                Our Slogan: You Win, We Win
              </h2>
              <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400 mb-4">
                We believe that software is a vehicle for commercial growth, not just an aesthetic expense. Every system we deploy is optimized for speed, security, and search indexing to ensure you capture and convert market demand.
              </p>
              <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                Our global engineering desk handles development, quality testing, and cloud infrastructure, while our marketing division optimizes client positioning across search directories.
              </p>
            </div>
            <div className="glass-panel rounded-3xl p-8 border border-slate-200/60 dark:border-slate-800 text-center">
              <BuildingOffice2Icon className="h-12 w-12 text-primary dark:text-accent mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Our Mission</h3>
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                To bridge the gap between technical design and target audiences by deploying compliant, secure, and beautiful code that drives long-term revenue growth.
              </p>
            </div>
          </div>

          {/* Timeline of growth */}
          <div className="mb-20">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-10 text-center">
              Timeline of Growth
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {timeline.map((item) => (
                <div
                  key={item.year}
                  className="glass-panel rounded-2xl p-6 border border-slate-200/60 dark:border-slate-800"
                >
                  <span className="text-2xl font-black text-primary dark:text-accent">
                    {item.year}
                  </span>
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white mt-2 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Core Values */}
          <div className="mb-20">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-10 text-center">
              Our Core Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map((v) => (
                <Card
                  key={v.title}
                  title={v.title}
                  description={v.desc}
                  icon={v.icon}
                />
              ))}
            </div>
          </div>

          {/* Social Initiatives CSR */}
          <div id="initiatives" className="scroll-mt-24">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-10 text-center">
              CSR & Social Initiatives
            </h2>
            <div className="space-y-6">
              {initiatives.map((init) => (
                <div
                  key={init.slug}
                  className="glass-panel rounded-3xl p-8 border border-slate-200/60 dark:border-slate-800 flex flex-col md:flex-row gap-6 items-start"
                >
                  <div className="md:w-1/3 shrink-0">
                    <span className="rounded-full bg-primary-50 dark:bg-slate-900 border border-primary-100 dark:border-slate-800 text-xs font-black text-primary dark:text-accent px-4 py-1.5 uppercase tracking-wider">
                      {init.impact}
                    </span>
                    <h3 className="text-xl font-bold text-slate-800 dark:text-white mt-3">
                      {init.title}
                    </h3>
                  </div>
                  <div className="md:w-2/3">
                    <p className="text-sm text-slate-600 dark:text-slate-350 leading-relaxed">
                      {init.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
