// components/ServicesGrid.tsx
"use client";

import { useState } from "react";
import { services } from "@/data/services";
import Card from "./Card";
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
} from "@heroicons/react/24/outline";

// Map string keys to actual Heroicons components
const iconMap: Record<string, any> = {
  GlobeAltIcon: <GlobeAltIcon className="h-6 w-6" />,
  PhoneIcon: <PhoneIcon className="h-6 w-6" />,
  CpuChipIcon: <CpuChipIcon className="h-6 w-6" />,
  ChartBarIcon: <ChartBarIcon className="h-6 w-6" />,
  PaintBrushIcon: <PaintBrushIcon className="h-6 w-6" />,
  LightBulbIcon: <LightBulbIcon className="h-6 w-6" />,
  BeakerIcon: <BeakerIcon className="h-6 w-6" />,
  ShieldCheckIcon: <ShieldCheckIcon className="h-6 w-6" />,
  DeviceTabletIcon: <DeviceTabletIcon className="h-6 w-6" />,
  LinkIcon: <LinkIcon className="h-6 w-6" />,
  CloudArrowDownIcon: <CloudArrowDownIcon className="h-6 w-6" />,
  UserGroupIcon: <UserGroupIcon className="h-6 w-6" />,
};

export default function ServicesGrid() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Services" },
    { id: "development", label: "Development" },
    { id: "ai-tech", label: "AI & Emerging Tech" },
    { id: "marketing", label: "SEO & Marketing" },
    { id: "security-support", label: "Security & Cloud" },
  ];

  const filteredServices = activeCategory === "all"
    ? services
    : services.filter((s) => s.category === activeCategory);

  return (
    <div className="w-full">
      {/* Category filters */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`rounded-full px-5 py-2 text-sm font-bold transition duration-300 ${
              activeCategory === cat.id
                ? "bg-gradient-to-r from-primary to-accent text-white shadow-md shadow-indigo-500/10"
                : "bg-white hover:bg-slate-100 text-slate-600 dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-slate-300 border border-slate-200/60 dark:border-slate-800"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map((srv) => (
          <div key={srv.slug} className="animate-in fade-in slide-in-from-bottom-4 duration-300">
            <Card
              title={srv.title}
              description={srv.description}
              href={`/services/${srv.slug}`}
              icon={iconMap[srv.iconName] || <GlobeAltIcon className="h-6 w-6" />}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
