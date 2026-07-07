// components/HomeProductsSection.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon } from "@heroicons/react/20/solid";
import { products, Product } from "@/data/products";
import ScrollReveal from "@/components/ScrollReveal";
import {
  BuildingOffice2Icon,
  CalculatorIcon,
  ShoppingBagIcon,
  ShoppingCartIcon,
  UserGroupIcon,
  IdentificationIcon,
  DeviceTabletIcon,
  AcademicCapIcon,
  CalendarDaysIcon,
  ClipboardDocumentCheckIcon,
  TruckIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";

const iconMap: Record<string, React.ReactNode> = {
  BuildingOffice2Icon: <BuildingOffice2Icon className="h-5 w-5" />,
  CalculatorIcon: <CalculatorIcon className="h-5 w-5" />,
  ShoppingBagIcon: <ShoppingBagIcon className="h-5 w-5" />,
  ShoppingCartIcon: <ShoppingCartIcon className="h-5 w-5" />,
  UserGroupIcon: <UserGroupIcon className="h-5 w-5" />,
  IdentificationIcon: <IdentificationIcon className="h-5 w-5" />,
  DeviceTabletIcon: <DeviceTabletIcon className="h-5 w-5" />,
  AcademicCapIcon: <AcademicCapIcon className="h-5 w-5" />,
  CalendarDaysIcon: <CalendarDaysIcon className="h-5 w-5" />,
  ClipboardDocumentCheckIcon: <ClipboardDocumentCheckIcon className="h-5 w-5" />,
  TruckIcon: <TruckIcon className="h-5 w-5" />,
  MapPinIcon: <MapPinIcon className="h-5 w-5" />,
};

const categoryConfig: Record<string, { label: string; emoji: string; gradient: string }> = {
  erp:       { label: "ERP & Finance",  emoji: "🏢", gradient: "from-slate-500 to-slate-700" },
  ecommerce: { label: "eCommerce",      emoji: "🛍️", gradient: "from-amber-500 to-orange-500" },
  crm:       { label: "CRM",            emoji: "🤝", gradient: "from-blue-500 to-indigo-600" },
  hrms:      { label: "HRMS",           emoji: "👥", gradient: "from-violet-500 to-purple-600" },
  pos:       { label: "Point of Sale",  emoji: "🖥️", gradient: "from-emerald-500 to-green-600" },
  saas:      { label: "SaaS Platforms", emoji: "☁️", gradient: "from-sky-500 to-cyan-600" },
  mobile:    { label: "Mobile Apps",    emoji: "📱", gradient: "from-rose-500 to-pink-600" },
};

const badgeColors: Record<string, string> = {
  New:        "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  Popular:    "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  Enterprise: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400",
};

const categoryOrder: Product["category"][] = ["erp", "ecommerce", "crm", "hrms", "pos", "saas", "mobile"];

export default function HomeProductsSection() {
  const [activeTab, setActiveTab] = useState<Product["category"]>("erp");

  const filteredProducts = products.filter((p) => p.category === activeTab);
  const config = categoryConfig[activeTab];
  const totalCount = products.length;

  return (
    <section className="py-4" id="products">
      {/* Section Header */}
      <ScrollReveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <span className="tag-badge mb-3 inline-flex">{totalCount}+ Ready-to-Deploy Products</span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mt-2">
              Our <span className="gradient-text">Products</span>
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-xl leading-relaxed">
              Plug-and-play software products — from ERP and CRM to eCommerce platforms and mobile apps — ready to launch and scale immediately.
            </p>
          </div>
          <Link href="/contact"
            className="inline-flex items-center gap-1.5 mt-4 md:mt-0 text-sm font-bold text-primary dark:text-accent hover:underline shrink-0">
            Request a Demo
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </ScrollReveal>

      {/* Category Tabs */}
      <ScrollReveal delay={100}>
        <div className="flex flex-wrap gap-2 mb-8">
          {categoryOrder.map((cat) => {
            const cfg = categoryConfig[cat];
            return (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`rounded-full px-4 py-2 text-sm font-bold transition-all duration-300 border ${
                  activeTab === cat
                    ? `bg-gradient-to-r ${cfg.gradient} text-white border-transparent shadow-brand-sm`
                    : "border-slate-200 dark:border-white/8 bg-white dark:bg-white/3 text-slate-600 dark:text-slate-400 hover:border-primary/25 hover:text-primary dark:hover:text-accent"
                }`}
              >
                <span className="mr-1.5">{cfg.emoji}</span>
                {cfg.label}
              </button>
            );
          })}
        </div>
      </ScrollReveal>

      {/* Products Grid */}
      <div key={activeTab} className="animate-fade-in">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProducts.map((product, i) => (
            <ScrollReveal key={product.slug} delay={i * 60} direction="up">
              <Link href="/contact"
                className="group relative flex flex-col p-6 rounded-2xl bg-white dark:bg-navy-800 border border-slate-100 dark:border-white/6 hover:border-primary/20 hover:shadow-brand-md transition-all duration-300 hover:-translate-y-1 h-full">
                {/* Colored top line */}
                <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${config.gradient} rounded-t-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`} />

                {/* Badge */}
                {product.badge && (
                  <span className={`absolute top-4 right-4 text-[10px] font-black uppercase tracking-wide px-2 py-0.5 rounded-full ${badgeColors[product.badge]}`}>
                    {product.badge}
                  </span>
                )}

                {/* Icon + Title */}
                <div className="flex items-start gap-3 mb-4">
                  <div className={`shrink-0 flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${config.gradient} text-white shadow-sm`}>
                    {iconMap[product.iconName] || <ShoppingBagIcon className="h-5 w-5" />}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug group-hover:text-primary dark:group-hover:text-accent transition-colors">
                      {product.title}
                    </h3>
                    <p className="text-xs text-slate-400">{product.tagline}</p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4 line-clamp-2">
                  {product.description}
                </p>

                {/* Features */}
                <ul className="space-y-1.5 mb-4">
                  {product.features.slice(0, 3).map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                      <span className={`mt-1 w-1.5 h-1.5 rounded-full shrink-0 bg-gradient-to-br ${config.gradient}`} />
                      {feat}
                    </li>
                  ))}
                </ul>

                {/* Tech pills */}
                <div className="flex flex-wrap gap-1.5 mt-auto mb-4">
                  {product.techStack.slice(0, 4).map((tech) => (
                    <span key={tech} className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* CTA row */}
                <div className="pt-3 border-t border-slate-100 dark:border-white/5 flex items-center justify-between">
                  <span className="text-xs font-bold text-primary dark:text-accent">Get a Live Demo</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 text-primary dark:text-accent opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-[-4px] group-hover:translate-x-0" />
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-white/5 flex items-center justify-between">
          <p className="text-xs text-slate-400">
            <span className="font-bold text-slate-600 dark:text-slate-300">{filteredProducts.length}</span>{" "}
            product{filteredProducts.length !== 1 ? "s" : ""} in {config.emoji} {config.label}
          </p>
          <Link href="/contact" className="text-xs font-bold text-primary dark:text-accent hover:underline flex items-center gap-1">
            Request custom pricing <ArrowRightIcon className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </section>
  );
}
