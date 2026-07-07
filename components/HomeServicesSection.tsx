// components/HomeServicesSection.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon } from "@heroicons/react/20/solid";
import { services } from "@/data/services";
import ScrollReveal from "@/components/ScrollReveal";
import {
  GlobeAltIcon,
  PhoneIcon,
  CpuChipIcon,
  ChartBarIcon,
  PaintBrushIcon,
  LightBulbIcon,
  BeakerIcon,
  ShieldCheckIcon,
  DeviceTabletIcon,
  LinkIcon,
  CloudArrowDownIcon,
  UserGroupIcon,
  SparklesIcon,
  BuildingOfficeIcon,
  CircleStackIcon,
  ShoppingCartIcon,
  ShoppingBagIcon,
  TruckIcon,
  HeartIcon,
  ClipboardDocumentListIcon,
  StarIcon,
  BoltIcon,
  FireIcon,
  WrenchScrewdriverIcon,
  ScissorsIcon,
  CodeBracketIcon,
  ServerIcon,
} from "@heroicons/react/24/outline";

const iconMap: Record<string, React.ReactNode> = {
  GlobeAltIcon: <GlobeAltIcon className="h-5 w-5" />,
  PhoneIcon: <PhoneIcon className="h-5 w-5" />,
  CpuChipIcon: <CpuChipIcon className="h-5 w-5" />,
  ChartBarIcon: <ChartBarIcon className="h-5 w-5" />,
  PaintBrushIcon: <PaintBrushIcon className="h-5 w-5" />,
  LightBulbIcon: <LightBulbIcon className="h-5 w-5" />,
  BeakerIcon: <BeakerIcon className="h-5 w-5" />,
  ShieldCheckIcon: <ShieldCheckIcon className="h-5 w-5" />,
  DeviceTabletIcon: <DeviceTabletIcon className="h-5 w-5" />,
  LinkIcon: <LinkIcon className="h-5 w-5" />,
  CloudArrowDownIcon: <CloudArrowDownIcon className="h-5 w-5" />,
  UserGroupIcon: <UserGroupIcon className="h-5 w-5" />,
  SparklesIcon: <SparklesIcon className="h-5 w-5" />,
  BuildingOfficeIcon: <BuildingOfficeIcon className="h-5 w-5" />,
  CircleStackIcon: <CircleStackIcon className="h-5 w-5" />,
  ShoppingCartIcon: <ShoppingCartIcon className="h-5 w-5" />,
  ShoppingBagIcon: <ShoppingBagIcon className="h-5 w-5" />,
  TruckIcon: <TruckIcon className="h-5 w-5" />,
  HeartIcon: <HeartIcon className="h-5 w-5" />,
  ClipboardDocumentListIcon: <ClipboardDocumentListIcon className="h-5 w-5" />,
  StarIcon: <StarIcon className="h-5 w-5" />,
  BoltIcon: <BoltIcon className="h-5 w-5" />,
  FireIcon: <FireIcon className="h-5 w-5" />,
  WrenchScrewdriverIcon: <WrenchScrewdriverIcon className="h-5 w-5" />,
  ScissorsIcon: <ScissorsIcon className="h-5 w-5" />,
  CodeBracketIcon: <CodeBracketIcon className="h-5 w-5" />,
  ServerIcon: <ServerIcon className="h-5 w-5" />,
};

const categoryConfig: Record<string, { label: string; emoji: string; gradient: string; accent: string }> = {
  development:       { label: "Development",      emoji: "💻", gradient: "from-blue-500 to-indigo-600",    accent: "hsl(230,75%,62%)" },
  "ai-tech":        { label: "AI & Tech",         emoji: "🤖", gradient: "from-violet-500 to-purple-600",  accent: "hsl(270,70%,65%)" },
  ecommerce:        { label: "eCommerce",          emoji: "🛒", gradient: "from-amber-500 to-orange-500",  accent: "hsl(35,90%,55%)" },
  "on-demand":      { label: "On-Demand Apps",    emoji: "⚡", gradient: "from-rose-500 to-pink-600",     accent: "hsl(350,80%,60%)" },
  "hire-developers":{ label: "Hire Developers",   emoji: "👨‍💻", gradient: "from-cyan-500 to-teal-600",    accent: "hsl(195,80%,50%)" },
  marketing:        { label: "SEO & Marketing",   emoji: "📈", gradient: "from-orange-500 to-amber-500",  accent: "hsl(25,90%,55%)" },
  "security-support":{ label: "Security & Cloud", emoji: "🛡️", gradient: "from-green-500 to-emerald-600", accent: "hsl(150,70%,45%)" },
};

const categoryOrder = [
  "development", "ai-tech", "ecommerce",
  "on-demand", "hire-developers", "marketing", "security-support",
];

export default function HomeServicesSection() {
  const [activeTab, setActiveTab] = useState("development");

  const filteredServices = services.filter((s) => s.category === activeTab);
  const config = categoryConfig[activeTab];
  const totalCount = services.length;

  return (
    <section className="py-20 relative overflow-hidden" id="services">
      {/* Background accents */}
      <div className="absolute inset-0 bg-dot-grid opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, hsl(230,75%,55%) 0%, transparent 65%)", filter: "blur(120px)", opacity: 0.07 }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-accent mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse inline-block" />
                {totalCount}+ Services Available
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-white mt-2">
                Our <span className="gradient-text">Services</span>
              </h2>
              <p className="text-sm text-slate-400 mt-2 max-w-xl leading-relaxed">
                From web development to AI solutions, on-demand apps, eCommerce and hiring — we cover every technology need.
              </p>
            </div>
            <Link href="/services"
              className="inline-flex items-center gap-1.5 mt-4 md:mt-0 text-sm font-bold text-accent hover:underline shrink-0">
              View All {totalCount} Services
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </ScrollReveal>

        {/* Category Tabs */}
        <ScrollReveal delay={100}>
          <div className="flex flex-wrap gap-2 mb-8">
            {categoryOrder.map((cat) => {
              const cfg = categoryConfig[cat];
              const isActive = activeTab === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`rounded-full px-4 py-2 text-sm font-bold transition-all duration-300 border ${
                    isActive
                      ? `bg-gradient-to-r ${cfg.gradient} text-white border-transparent shadow-lg`
                      : "border-white/10 bg-white/4 text-slate-400 hover:text-white hover:bg-white/8"
                  }`}
                >
                  <span className="mr-1.5">{cfg.emoji}</span>
                  {cfg.label}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Services Grid */}
        <div key={activeTab} className="animate-fade-in">
          {/* Accent top-border panel */}
          <div className="rounded-2xl overflow-hidden border border-white/6"
            style={{ background: "rgba(255,255,255,0.03)" }}>
            {/* Color top stripe */}
            <div className={`h-1 w-full bg-gradient-to-r ${config.gradient}`} />

            <div className="p-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                {filteredServices.map((srv, i) => (
                  <ScrollReveal key={srv.slug} delay={i * 40} direction="up">
                    <Link href={`/services/${srv.slug}`}
                      className="group flex items-start gap-3 p-4 rounded-xl border border-white/6 bg-white/3 hover:bg-white/7 hover:border-white/15 transition-all duration-300">
                      <div
                        className={`shrink-0 flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br ${config.gradient} text-white shadow-sm`}>
                        {iconMap[srv.iconName] || <GlobeAltIcon className="h-5 w-5" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-bold text-slate-200 group-hover:text-white leading-snug line-clamp-2 transition-colors">
                          {srv.title}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{srv.description}</p>
                      </div>
                      <ArrowUpRightIcon className="h-3.5 w-3.5 text-slate-600 group-hover:text-accent shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 transition-all duration-200" />
                    </Link>
                  </ScrollReveal>
                ))}
              </div>

              {/* Footer of panel */}
              <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between">
                <p className="text-xs text-slate-600">
                  <span className="font-bold text-slate-400">{filteredServices.length}</span> services in{" "}
                  {config.emoji} {config.label}
                </p>
                <Link href={`/services?category=${activeTab}`}
                  className="text-xs font-bold text-accent hover:underline flex items-center gap-1">
                  See all {config.label} <ArrowRightIcon className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
