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
  SparklesIcon: <SparklesIcon className="h-6 w-6" />,
  BuildingOfficeIcon: <BuildingOfficeIcon className="h-6 w-6" />,
  CircleStackIcon: <CircleStackIcon className="h-6 w-6" />,
  ShoppingCartIcon: <ShoppingCartIcon className="h-6 w-6" />,
  ShoppingBagIcon: <ShoppingBagIcon className="h-6 w-6" />,
  TruckIcon: <TruckIcon className="h-6 w-6" />,
  HeartIcon: <HeartIcon className="h-6 w-6" />,
  ClipboardDocumentListIcon: <ClipboardDocumentListIcon className="h-6 w-6" />,
  StarIcon: <StarIcon className="h-6 w-6" />,
  BoltIcon: <BoltIcon className="h-6 w-6" />,
  FireIcon: <FireIcon className="h-6 w-6" />,
  WrenchScrewdriverIcon: <WrenchScrewdriverIcon className="h-6 w-6" />,
  ScissorsIcon: <ScissorsIcon className="h-6 w-6" />,
  CodeBracketIcon: <CodeBracketIcon className="h-6 w-6" />,
  ServerIcon: <ServerIcon className="h-6 w-6" />,
};

const categoryColors: Record<string, string> = {
  development: "from-blue-500 to-indigo-600",
  "ai-tech": "from-purple-500 to-violet-600",
  marketing: "from-orange-500 to-amber-500",
  "security-support": "from-green-500 to-emerald-600",
  "on-demand": "from-rose-500 to-pink-600",
  "hire-developers": "from-cyan-500 to-teal-600",
  ecommerce: "from-yellow-500 to-orange-500",
};

export default function ServicesGrid() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Services", emoji: "✦" },
    { id: "development", label: "Development", emoji: "💻" },
    { id: "ai-tech", label: "AI & Emerging Tech", emoji: "🤖" },
    { id: "ecommerce", label: "eCommerce", emoji: "🛒" },
    { id: "on-demand", label: "On-Demand Apps", emoji: "⚡" },
    { id: "hire-developers", label: "Hire Developers", emoji: "👨‍💻" },
    { id: "marketing", label: "SEO & Marketing", emoji: "📈" },
    { id: "security-support", label: "Security & Cloud", emoji: "🛡️" },
  ];

  const filteredServices =
    activeCategory === "all"
      ? services
      : services.filter((s) => s.category === activeCategory);

  return (
    <div className="w-full">
      {/* Category filter tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`rounded-full px-4 py-2 text-sm font-bold transition-all duration-300 ${
              activeCategory === cat.id
                ? "bg-gradient-to-r from-primary to-accent text-white shadow-md shadow-indigo-500/20 scale-105"
                : "bg-white hover:bg-slate-100 text-slate-600 dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-slate-300 border border-slate-200/60 dark:border-slate-800 hover:scale-105"
            }`}
          >
            <span className="mr-1.5">{cat.emoji}</span>
            {cat.label}
          </button>
        ))}
      </div>

      {/* Count indicator */}
      <p className="text-center text-sm text-slate-500 dark:text-slate-400 mb-6">
        Showing{" "}
        <span className="font-bold text-primary dark:text-accent">
          {filteredServices.length}
        </span>{" "}
        {filteredServices.length === 1 ? "service" : "services"}
        {activeCategory !== "all" && (
          <span>
            {" "}
            in{" "}
            <span className="font-semibold">
              {categories.find((c) => c.id === activeCategory)?.label}
            </span>
          </span>
        )}
      </p>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map((srv) => (
          <div
            key={srv.slug}
            className="animate-in fade-in slide-in-from-bottom-4 duration-300"
          >
            <Card
              title={srv.title}
              description={srv.description}
              href={`/services/${srv.slug}`}
              icon={iconMap[srv.iconName] || <GlobeAltIcon className="h-6 w-6" />}
              accentGradient={categoryColors[srv.category]}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
