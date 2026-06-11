// app/industries/page.tsx
"use client";

import { industries } from "@/data/industries";
import Seo from "@/utils/seo";
import Card from "@/components/Card";
import {
  HeartIcon,
  CreditCardIcon,
  HomeIcon,
  ShoppingCartIcon,
  AcademicCapIcon,
  TruckIcon,
  WrenchIcon,
} from "@heroicons/react/24/outline";

export default function IndustriesPage() {
  // Map slugs to beautiful Heroicons
  const iconMap: Record<string, any> = {
    healthcare: <HeartIcon className="h-6 w-6" />,
    fintech: <CreditCardIcon className="h-6 w-6" />,
    "real-estate": <HomeIcon className="h-6 w-6" />,
    ecommerce: <ShoppingCartIcon className="h-6 w-6" />,
    education: <AcademicCapIcon className="h-6 w-6" />,
    logistics: <TruckIcon className="h-6 w-6" />,
    automotive: <WrenchIcon className="h-6 w-6" />,
  };

  return (
    <>
      <Seo
        title="Industries We Serve – YS Technology"
        description="Explore custom software development and digital marketing solutions tailored for Healthcare, FinTech, E-Commerce, and Education."
      />
      <section className="py-20 relative overflow-hidden">
        {/* Glow backdrop blob */}
        <div className="glow-blob bg-indigo-500 w-[500px] h-[500px] top-10 left-10" />

        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="text-center mb-16">
            <span className="text-xs font-black uppercase tracking-wider text-primary dark:text-accent">
              Sector Expertise
            </span>
            <h1 className="text-4xl md:text-5xl font-black mb-4">
              Industries We{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Serve
              </span>
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
              We design specialized software platforms engineered to automate processes and ensure compliance across industries.
            </p>
          </div>

          {/* Grid list using Card component */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind) => (
              <div key={ind.slug} className="animate-in fade-in duration-300">
                <Card
                  title={ind.name}
                  description={ind.description}
                  icon={iconMap[ind.slug] || <HomeIcon className="h-6 w-6" />}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
