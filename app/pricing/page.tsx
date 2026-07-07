// app/pricing/page.tsx
"use client";

import { useState } from "react";
import Seo from "@/utils/seo";
import PageBanner from "@/components/PageBanner";
import ScrollReveal from "@/components/ScrollReveal";
import { CheckIcon } from "@heroicons/react/20/solid";
import { SparklesIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

const packages = [
  {
    name: "Starter Web",
    price: "$1,499",
    period: "per project",
    description: "Perfect for local companies looking to secure search engine footprint.",
    features: [
      "Up to 5 custom layout pages",
      "Full mobile responsive design",
      "Technical SEO standard tags",
      "Lead form integration",
      "1 month support",
    ],
    cta: "Get Started",
    featured: false,
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    name: "Advanced SaaS & Mobile",
    price: "$4,899",
    period: "per project",
    description: "Bespoke database-driven apps with premium responsive layouts.",
    features: [
      "Fully custom Next.js/React framework",
      "Figma UI/UX prototyping",
      "Stripe payment integration",
      "Secure cloud API database",
      "3 months managed support",
    ],
    cta: "Build Custom",
    featured: true,
    gradient: "from-primary to-accent",
  },
  {
    name: "Cognitive AI Enterprise",
    price: "$9,999",
    period: "per project",
    description: "Cutting-edge software with custom models and automated agents.",
    features: [
      "Custom LLM API pipeline & vectors",
      "Microservices serverless architecture",
      "Advanced cybersecurity audits",
      "Kubernetes cloud deployment",
      "6 months priority SLA support",
    ],
    cta: "Schedule Consultation",
    featured: false,
    gradient: "from-violet-500 to-purple-600",
  },
];

export default function PricingPage() {
  const [projectType, setProjectType] = useState<string>("web");
  const [pageCount, setPageCount] = useState<string>("small");
  const [designLevel, setDesignLevel] = useState<string>("premium");
  const [addons, setAddons] = useState<string[]>([]);
  const [timeline, setTimeline] = useState<string>("normal");

  const toggleAddon = (id: string) => {
    setAddons((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  const calculateEstimate = () => {
    let base = 0;
    if (projectType === "web")    base += 1500;
    if (projectType === "mobile") base += 3000;
    if (projectType === "saas")   base += 4500;
    if (projectType === "ai")     base += 6000;
    if (pageCount === "medium")   base += 600;
    if (pageCount === "large")    base += 1400;
    if (pageCount === "enterprise")base += 2800;
    if (designLevel === "premium") base += 800;
    if (designLevel === "custom")  base += 2000;
    if (addons.includes("seo"))      base += 500;
    if (addons.includes("security")) base += 700;
    if (addons.includes("cloud"))    base += 900;
    if (addons.includes("support"))  base += 1200;
    if (timeline === "rushed")   base *= 1.35;
    if (timeline === "extended") base *= 0.9;
    return Math.round(base);
  };

  const estimate = calculateEstimate();
  const formattedEstimate = new Intl.NumberFormat("en-US", {
    style: "currency", currency: "USD", maximumFractionDigits: 0,
  }).format(estimate);

  const selectClass = "w-full rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 px-4 py-3 text-sm text-slate-800 dark:text-white focus:outline-none focus:border-primary/50 dark:focus:border-accent/30 transition";

  return (
    <>
      <Seo
        title="Pricing & Project Cost Calculator – YS Technology"
        description="Calculate estimated custom software budgets or browse ready-made development service packages."
      />

      <PageBanner
        title="Transparent Pricing & Packages"
        accentWord="Pricing & Packages"
        subtitle="Get an instant cost estimation for custom software design, or select a flat-rate package."
        breadcrumbs={[{ label: "Pricing" }]}
      />

      {/* Pricing Cards */}
      <section className="py-20 bg-white dark:bg-navy">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="tag-badge mb-4 inline-flex">Service Packages</span>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white">
                Choose Your <span className="gradient-text">Package</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
            {packages.map((pkg, i) => (
              <ScrollReveal key={pkg.name} delay={i * 100}>
                <div className={`relative flex flex-col h-full rounded-2xl border p-8 transition-all duration-300 ${
                  pkg.featured
                    ? "border-primary/40 dark:border-accent/20 shadow-brand-lg bg-white dark:bg-navy-800 scale-[1.03]"
                    : "border-slate-100 dark:border-white/6 bg-white dark:bg-navy-800"
                }`}>
                  {/* Popular badge */}
                  {pkg.featured && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-primary to-accent px-4 py-1.5 text-xs font-black text-white shadow-brand-sm">
                      <SparklesIcon className="h-3.5 w-3.5" />
                      Most Popular
                    </div>
                  )}

                  {/* Top color stripe */}
                  <div className={`h-1 w-full rounded-full bg-gradient-to-r ${pkg.gradient} mb-7`} />

                  <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2">{pkg.name}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 min-h-[40px]">{pkg.description}</p>

                  <div className="flex items-baseline mb-7">
                    <span className="text-4xl font-black gradient-text">{pkg.price}</span>
                    <span className="ml-2 text-sm text-slate-500 dark:text-slate-400">{pkg.period}</span>
                  </div>

                  <ul className="space-y-3 mb-8 flex-1">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3">
                        <span className={`mt-0.5 w-5 h-5 rounded-full bg-gradient-to-br ${pkg.gradient} flex items-center justify-center shrink-0`}>
                          <CheckIcon className="h-3 w-3 text-white" />
                        </span>
                        <span className="text-sm text-slate-600 dark:text-slate-300">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <Link href="/contact"
                    className={`block text-center rounded-xl py-3 text-sm font-bold transition-all duration-300 ${
                      pkg.featured
                        ? "bg-gradient-to-r from-primary to-accent text-white shadow-brand-sm hover:shadow-brand-md hover:scale-105"
                        : "bg-slate-100 dark:bg-white/8 hover:bg-slate-200 dark:hover:bg-white/12 text-slate-800 dark:text-white"
                    }`}>
                    {pkg.cta}
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Cost Calculator */}
          <ScrollReveal>
            <div className="rounded-2xl border border-slate-100 dark:border-white/6 bg-white dark:bg-navy-800 p-8 md:p-12">
              <div className="text-center mb-10">
                <span className="tag-badge mb-4 inline-flex">Live Estimator</span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white">
                  Project Budget <span className="gradient-text">Cost Estimator</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Controls */}
                <div className="space-y-6">
                  {[
                    {
                      label: "Project Type",
                      value: projectType,
                      onChange: setProjectType,
                      options: [
                        { value: "web", label: "Web Design & Development" },
                        { value: "mobile", label: "Mobile App Development" },
                        { value: "saas", label: "Custom Software / SaaS" },
                        { value: "ai", label: "AI / Machine Learning Project" },
                      ],
                    },
                    {
                      label: "Project Scope",
                      value: pageCount,
                      onChange: setPageCount,
                      options: [
                        { value: "small", label: "Small Scope (1–5 pages/views)" },
                        { value: "medium", label: "Medium Scope (6–15 pages/views)" },
                        { value: "large", label: "Large Scope (16–30 pages/views)" },
                        { value: "enterprise", label: "Enterprise Scope (30+ pages/views)" },
                      ],
                    },
                    {
                      label: "UI/UX Design Level",
                      value: designLevel,
                      onChange: setDesignLevel,
                      options: [
                        { value: "standard", label: "Standard Template Optimization" },
                        { value: "premium", label: "Premium UI/UX Figma Prototype" },
                        { value: "custom", label: "Bespoke Enterprise Design System" },
                      ],
                    },
                  ].map((sel) => (
                    <div key={sel.label}>
                      <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">{sel.label}</label>
                      <select className={selectClass} value={sel.value} onChange={(e) => sel.onChange(e.target.value)}>
                        {sel.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                      </select>
                    </div>
                  ))}

                  {/* Addons */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Add-ons (Optional)</label>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { id: "seo", label: "Technical SEO Setup" },
                        { id: "security", label: "Cybersecurity Auditing" },
                        { id: "cloud", label: "CI/CD & Cloud Setup" },
                        { id: "support", label: "Managed 24/7 SLA Support" },
                      ].map((addon) => (
                        <button key={addon.id} type="button" onClick={() => toggleAddon(addon.id)}
                          className={`rounded-xl border p-3 text-left text-xs font-semibold transition-all ${
                            addons.includes(addon.id)
                              ? "border-primary/40 dark:border-accent/30 bg-primary/5 dark:bg-accent/5 text-primary dark:text-accent font-bold"
                              : "border-slate-200 dark:border-white/8 bg-white dark:bg-white/3 text-slate-700 dark:text-slate-300 hover:border-primary/20"
                          }`}>
                          {addon.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Timeline */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Project Timeline</label>
                    <div className="flex gap-3">
                      {[
                        { id: "extended", label: "Relaxed −10%" },
                        { id: "normal", label: "Standard" },
                        { id: "rushed", label: "Rushed +35%" },
                      ].map((t) => (
                        <button key={t.id} type="button" onClick={() => setTimeline(t.id)}
                          className={`flex-1 rounded-xl py-2.5 text-xs font-bold transition-all border ${
                            timeline === t.id
                              ? "bg-gradient-to-r from-primary to-accent text-white border-transparent shadow-brand-sm"
                              : "border-slate-200 dark:border-white/8 bg-white dark:bg-white/3 text-slate-600 dark:text-slate-400 hover:border-primary/20"
                          }`}>
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Estimate Display */}
                <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 dark:from-white/3 dark:to-white/5 border border-slate-200/60 dark:border-white/8 p-8 text-center">
                  <div>
                    <p className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-2">Estimated Cost Baseline</p>
                    <div className="text-5xl md:text-6xl font-black gradient-text py-6 tabular-nums">
                      {formattedEstimate}
                    </div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 max-w-xs mx-auto leading-relaxed">
                      This estimation is based on developer resources, code complexity, and deployment scope. Final quotes may vary following direct review of specification documents.
                    </p>
                  </div>
                  <div className="mt-8">
                    <Link
                      href={`/contact?type=${projectType}&budget=${estimate}`}
                      className="btn-primary w-full justify-center text-sm">
                      Submit Estimate for Review
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
