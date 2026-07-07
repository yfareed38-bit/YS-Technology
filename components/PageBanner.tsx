// components/PageBanner.tsx
"use client";

import Link from "next/link";
import { HomeIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBannerProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  accentWord?: string; // word in title to highlight with gradient
}

export default function PageBanner({
  title,
  subtitle,
  breadcrumbs = [],
  accentWord,
}: PageBannerProps) {
  // Split title to highlight accent word
  const renderTitle = () => {
    if (!accentWord) return <span className="text-white">{title}</span>;
    const parts = title.split(accentWord);
    return (
      <>
        <span className="text-white">{parts[0]}</span>
        <span className="gradient-text">{accentWord}</span>
        <span className="text-white">{parts[1]}</span>
      </>
    );
  };

  return (
    <div className="page-banner">
      {/* Glow orbs */}
      <div
        className="absolute top-0 left-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, hsl(230,75%,55%) 0%, transparent 70%)",
          filter: "blur(80px)",
          opacity: 0.18,
        }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, hsl(195,90%,50%) 0%, transparent 70%)",
          filter: "blur(70px)",
          opacity: 0.15,
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 pt-4">
        {/* Breadcrumb */}
        <nav
          className="flex items-center justify-center gap-1.5 text-xs text-slate-400 mb-6 flex-wrap"
          aria-label="Breadcrumb"
        >
          <Link
            href="/"
            className="flex items-center gap-1 hover:text-white transition"
          >
            <HomeIcon className="h-3.5 w-3.5" />
            <span>Home</span>
          </Link>
          {breadcrumbs.map((crumb, i) => (
            <span key={i} className="flex items-center gap-1.5">
              <ChevronRightIcon className="h-3 w-3 text-slate-600" />
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="hover:text-white transition"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-slate-300 font-semibold">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-5 leading-tight tracking-tight">
          {renderTitle()}
        </h1>

        {/* Subtitle */}
        {subtitle && (
          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        )}

        {/* Decorative line */}
        <div className="mt-8 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-primary to-accent" />
      </div>
    </div>
  );
}
