// app/pricing/page.tsx
"use client";

import { useState } from "react";
import Seo from "@/utils/seo";
import { CheckIcon } from "@heroicons/react/20/solid";
import Link from "next/link";

export default function PricingPage() {
  // Calculator states
  const [projectType, setProjectType] = useState<string>("web");
  const [pageCount, setPageCount] = useState<string>("small");
  const [designLevel, setDesignLevel] = useState<string>("premium");
  const [addons, setAddons] = useState<string[]>([]);
  const [timeline, setTimeline] = useState<string>("normal");

  const toggleAddon = (id: string) => {
    if (addons.includes(id)) {
      setAddons(addons.filter((item) => item !== id));
    } else {
      setAddons([...addons, id]);
    }
  };

  const calculateEstimate = () => {
    let base = 0;
    // Project Type
    if (projectType === "web") base += 1500;
    else if (projectType === "mobile") base += 3000;
    else if (projectType === "saas") base += 4500;
    else if (projectType === "ai") base += 6000;

    // Page count
    if (pageCount === "medium") base += 600;
    else if (pageCount === "large") base += 1400;
    else if (pageCount === "enterprise") base += 2800;

    // Design level
    if (designLevel === "premium") base += 800;
    else if (designLevel === "custom") base += 2000;

    // Addons
    if (addons.includes("seo")) base += 500;
    if (addons.includes("security")) base += 700;
    if (addons.includes("cloud")) base += 900;
    if (addons.includes("support")) base += 1200;

    // Timeline modifier
    if (timeline === "rushed") base *= 1.35;
    else if (timeline === "extended") base *= 0.9;

    return Math.round(base);
  };

  const formattedEstimate = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(calculateEstimate());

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
    },
  ];

  return (
    <>
      <Seo
        title="Pricing & Project Cost Calculator – YS Technology"
        description="Calculate estimated custom software budgets or browse ready-made development service packages."
      />
      <section className="py-20 relative overflow-hidden">
        {/* Glow backdrop blobs */}
        <div className="glow-blob bg-pink-500 w-[400px] h-[400px] top-10 right-10" />
        <div className="glow-blob bg-indigo-500 w-[500px] h-[500px] bottom-10 left-10" />

        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-black mb-4">
              Transparent{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Pricing & Packages
              </span>
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
              Get an instant cost estimation for custom software design, or select a flat-rate package.
            </p>
          </div>

          {/* Pricing Packages Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={`glass-panel rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 relative ${
                  pkg.featured
                    ? "border-primary dark:border-accent ring-2 ring-primary/45 shadow-xl scale-105"
                    : "border-slate-200/60 dark:border-slate-800"
                }`}
              >
                {pkg.featured && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary to-accent px-4 py-1 text-xs font-black text-white uppercase tracking-wider">
                    Most Popular
                  </span>
                )}
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    {pkg.name}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 min-h-[40px]">
                    {pkg.description}
                  </p>
                  <div className="flex items-baseline mb-6">
                    <span className="text-4xl font-extrabold text-slate-900 dark:text-white">
                      {pkg.price}
                    </span>
                    <span className="ml-2 text-sm text-slate-500 dark:text-slate-400">
                      {pkg.period}
                    </span>
                  </div>
                  <ul className="space-y-4 mb-8">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3">
                        <CheckIcon className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-600 dark:text-slate-300">
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/contact"
                  className={`block text-center rounded-xl py-3 text-sm font-bold transition duration-300 ${
                    pkg.featured
                      ? "bg-gradient-to-r from-primary to-accent text-white"
                      : "bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-white"
                  }`}
                >
                  {pkg.cta}
                </Link>
              </div>
            ))}
          </div>

          {/* Cost Calculator Section */}
          <div className="glass-panel rounded-3xl p-8 md:p-12 border border-slate-200/60 dark:border-slate-800">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-8 text-center">
              Project Budget{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Cost Estimator
              </span>
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Controls */}
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                    Project Type
                  </label>
                  <select
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                  >
                    <option value="web">Web Design & Development</option>
                    <option value="mobile">Mobile App Development</option>
                    <option value="saas">Custom Software / SaaS</option>
                    <option value="ai">AI / Machine Learning Project</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                    Project Scope (Size)
                  </label>
                  <select
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                    value={pageCount}
                    onChange={(e) => setPageCount(e.target.value)}
                  >
                    <option value="small">Small Scope (1-5 pages/views)</option>
                    <option value="medium">Medium Scope (6-15 pages/views)</option>
                    <option value="large">Large Scope (16-30 pages/views)</option>
                    <option value="enterprise">Enterprise Scope (30+ pages/views)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                    UI/UX Design Level
                  </label>
                  <select
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                    value={designLevel}
                    onChange={(e) => setDesignLevel(e.target.value)}
                  >
                    <option value="standard">Standard Template Optimization</option>
                    <option value="premium">Premium UI/UX Figma Prototype</option>
                    <option value="custom">Bespoke Enterprise Design System</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                    Add-ons (Optional)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { id: "seo", label: "Technical SEO Setup" },
                      { id: "security", label: "Cybersecurity Auditing" },
                      { id: "cloud", label: "CI/CD & Cloud Setup" },
                      { id: "support", label: "Managed 24/7 SLA Support" },
                    ].map((addon) => (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={`rounded-xl border p-3.5 text-left text-sm font-semibold transition ${
                          addons.includes(addon.id)
                            ? "border-primary bg-primary/5 text-primary dark:border-accent dark:bg-accent/5 dark:text-accent font-bold"
                            : "border-slate-200/60 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-850 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {addon.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                    Project Timeline
                  </label>
                  <div className="flex gap-4">
                    {[
                      { id: "extended", label: "Relaxed (-10% cost)" },
                      { id: "normal", label: "Standard" },
                      { id: "rushed", label: "Rushed (+35% cost)" },
                    ].map((time) => (
                      <button
                        key={time.id}
                        type="button"
                        onClick={() => setTimeline(time.id)}
                        className={`flex-1 rounded-xl py-2 px-3 text-center text-xs font-bold transition duration-300 border ${
                          timeline === time.id
                            ? "bg-slate-800 dark:bg-slate-100 text-white dark:text-slate-800 border-transparent"
                            : "border-slate-200 dark:border-slate-800 bg-white hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
                        }`}
                      >
                        {time.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Estimate Display */}
              <div className="flex flex-col justify-between rounded-3xl bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800/50 p-8 text-center">
                <div>
                  <h3 className="text-lg font-bold text-slate-500 dark:text-slate-400 mb-2">
                    Estimated Cost Baseline
                  </h3>
                  <div className="text-5xl md:text-6xl font-black tracking-tight text-primary dark:text-white py-6">
                    {formattedEstimate}
                  </div>
                  <p className="text-xs text-slate-400 dark:text-slate-500 max-w-xs mx-auto leading-relaxed">
                    This estimation is based on developer resources, code complexity, and deployment scope. Final quotes may vary following direct review of specification documents.
                  </p>
                </div>

                <div className="mt-8">
                  <Link
                    href={`/contact?type=${projectType}&budget=${calculateEstimate()}`}
                    className="block rounded-xl bg-gradient-to-r from-primary to-accent hover:scale-105 active:scale-95 py-4 text-sm font-extrabold text-white shadow-lg shadow-indigo-500/20 transition duration-300"
                  >
                    Submit Estimate for Review
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
