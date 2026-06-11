// components/HeroSection.tsx
"use client";

import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/20/solid";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32 bg-slate-950 text-white rounded-3xl mb-12 shadow-2xl">
      {/* Mesh gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(99,102,241,0.2),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(236,72,153,0.15),transparent_50%)]" />
      
      {/* Decorative grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="container mx-auto px-6 md:px-12 text-center relative z-10 max-w-4xl">
        <span className="inline-block rounded-full bg-indigo-500/10 border border-indigo-500/35 px-4 py-1.5 text-xs font-black uppercase tracking-wider text-indigo-400 mb-6 animate-pulse">
          Your Success, Our Success
        </span>
        
        <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight tracking-tight">
          Empowering Your{" "}
          <span className="bg-gradient-to-r from-primary-400 via-indigo-300 to-accent bg-clip-text text-transparent">
            Digital Architecture
          </span>
        </h1>
        
        <p className="text-base md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed font-light">
          Premium software development, technical SEO consultancy, and custom AI systems engineered to scale your business internationally.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/services"
            className="w-full sm:w-auto rounded-full bg-gradient-to-r from-primary to-accent hover:scale-105 active:scale-95 px-8 py-4 text-sm font-bold text-white shadow-xl shadow-indigo-500/20 hover:shadow-indigo-500/40 transition duration-300 flex items-center justify-center gap-2 group"
          >
            <span>Explore Services</span>
            <ArrowRightIcon className="h-4 w-4 transform transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/pricing"
            className="w-full sm:w-auto rounded-full bg-white/10 hover:bg-white/15 border border-white/20 hover:scale-105 active:scale-95 px-8 py-4 text-sm font-bold text-white transition duration-300"
          >
            Calculate Cost
          </Link>
        </div>
      </div>
    </section>
  );
}
