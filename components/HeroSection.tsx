// components/HeroSection.tsx
"use client";

import Link from "next/link";
import { ArrowRightIcon, PlayIcon } from "@heroicons/react/20/solid";
import {
  CodeBracketIcon,
  CpuChipIcon,
  GlobeAltIcon,
  ShieldCheckIcon,
  DevicePhoneMobileIcon,
  CloudIcon,
} from "@heroicons/react/24/outline";

const stats = [
  { value: "550+", label: "Projects Delivered" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "30+", label: "Countries Served" },
  { value: "12+", label: "Years Experience" },
];

const techBadges = [
  { icon: <CodeBracketIcon className="h-4 w-4" />, label: "Web & Mobile", color: "from-blue-500 to-indigo-600" },
  { icon: <CpuChipIcon className="h-4 w-4" />, label: "AI & ML", color: "from-violet-500 to-purple-600" },
  { icon: <GlobeAltIcon className="h-4 w-4" />, label: "Global SEO", color: "from-orange-400 to-amber-500" },
  { icon: <ShieldCheckIcon className="h-4 w-4" />, label: "Cybersecurity", color: "from-green-500 to-emerald-600" },
  { icon: <DevicePhoneMobileIcon className="h-4 w-4" />, label: "Mobile Apps", color: "from-pink-500 to-rose-600" },
  { icon: <CloudIcon className="h-4 w-4" />, label: "Cloud & DevOps", color: "from-sky-500 to-cyan-600" },
];

export default function HeroSection() {
  return (
    <section
      className="relative overflow-hidden flex flex-col"
      style={{ background: "linear-gradient(145deg, #04080f 0%, #060c1a 40%, #081122 70%, #04080f 100%)" }}
    >
      {/* ── Background meshes ── */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Primary glow — top left */}
        <div className="absolute -top-20 -left-20 w-[600px] h-[600px] rounded-full"
          style={{ background: "radial-gradient(circle, hsl(230,75%,55%) 0%, transparent 65%)", filter: "blur(90px)", opacity: 0.18 }} />
        {/* Accent glow — bottom right */}
        <div className="absolute -bottom-20 -right-10 w-[500px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(circle, hsl(195,90%,50%) 0%, transparent 65%)", filter: "blur(90px)", opacity: 0.14 }} />
        {/* Center subtle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full"
          style={{ background: "radial-gradient(circle, hsl(250,70%,60%) 0%, transparent 70%)", filter: "blur(110px)", opacity: 0.08 }} />
      </div>

      {/* ── Dot grid ── */}
      <div className="absolute inset-0 pointer-events-none opacity-25 bg-dot-grid" />

      {/* ── Horizontal scan lines ── */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{ backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px)", backgroundSize: "100% 72px" }} />

      {/* ── Hero content ── */}
      <div className="relative z-10 w-full px-6 md:px-10 lg:px-16 py-24 md:py-32 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 xl:gap-20 items-center">

          {/* ─ LEFT COPY ─ */}
          <div>
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-accent/30 bg-accent/8 px-5 py-2 mb-8 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inset-0 rounded-full bg-accent opacity-70" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              <span className="text-xs font-bold tracking-widest uppercase text-accent">
                Trusted by 350+ Global Brands
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl sm:text-6xl xl:text-7xl font-black leading-[1.04] tracking-tight text-white mb-6">
              We Build
              <br />
              <span className="relative inline-block mt-2">
                <span style={{ background: "linear-gradient(135deg, hsl(195,90%,60%) 0%, hsl(230,75%,65%) 50%, hsl(260,80%,70%) 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  Digital Futures
                </span>
                {/* Wavy underline */}
                <svg className="absolute -bottom-2 left-0 w-full" height="6" viewBox="0 0 320 6" preserveAspectRatio="none">
                  <path d="M0,3 Q40,0 80,3 Q120,6 160,3 Q200,0 240,3 Q280,6 320,3"
                    stroke="url(#heroLine)" strokeWidth="2" fill="none" strokeLinecap="round" />
                  <defs>
                    <linearGradient id="heroLine" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="hsl(195,90%,55%)" />
                      <stop offset="100%" stopColor="hsl(260,80%,70%)" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
              <br className="hidden sm:block" />
              <span className="text-white">That Scale.</span>
            </h1>

            {/* Sub-copy */}
            <p className="text-base md:text-lg text-slate-400 leading-relaxed mb-10 max-w-lg font-light">
              Premium software engineering, AI systems, technical SEO and dedicated talent —
              all from one agency trusted across <strong className="text-slate-300 font-semibold">30+ countries</strong>.
            </p>

            {/* CTA Row */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-12">
              <Link href="/contact" className="btn-primary group text-sm">
                Start Your Project
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link href="/portfolio"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-slate-300 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all duration-300">
                <PlayIcon className="h-4 w-4 text-accent" />
                View Portfolio
              </Link>
            </div>

            {/* Tech stack pills */}
            <div className="border-t border-white/5 pt-8">
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-600 mb-4">
                Technologies We Master
              </p>
              <div className="flex flex-wrap gap-2.5">
                {["Next.js", "React", "Node.js", "Python", ".NET", "Flutter", "AWS", "OpenAI", "Kubernetes"].map((t) => (
                  <span key={t}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg text-slate-400 border border-white/8 bg-white/3 hover:border-accent/30 hover:text-accent transition-colors cursor-default">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ─ RIGHT VISUAL ─ */}
          <div className="relative hidden lg:block">
            {/* Floating orbit ring */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-80 h-80 rounded-full border border-white/5" />
              <div className="absolute w-64 h-64 rounded-full border border-accent/10" />
            </div>

            {/* Main glass card */}
            <div className="glass-dark rounded-2xl p-7 mb-4 relative z-10 border border-white/8">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">
                    Projects Delivered
                  </p>
                  <p className="text-5xl font-black text-white">550<span className="text-accent">+</span></p>
                </div>
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                  style={{ background: "linear-gradient(135deg, hsl(230,75%,55%), hsl(195,90%,50%))" }}>
                  <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
              </div>
              {/* Bar chart */}
              <div className="flex items-end gap-1.5 h-14">
                {[35, 55, 45, 70, 58, 80, 65, 90, 72, 95].map((h, i) => (
                  <div key={i} className="flex-1 rounded-sm transition-opacity hover:opacity-100 opacity-70"
                    style={{ height: `${h}%`, background: `linear-gradient(to top, hsl(230,75%,55%), hsl(${195 + i * 4},85%,${50 + i * 2}%))` }} />
                ))}
              </div>
              <p className="text-xs text-slate-500 mt-3">Across 30+ countries · 7 industries</p>
            </div>

            {/* Tech capability badges grid */}
            <div className="grid grid-cols-3 gap-3">
              {techBadges.map((b) => (
                <div key={b.label}
                  className="glass-dark rounded-xl p-3.5 flex flex-col items-center gap-2 border border-white/5 hover:border-white/15 transition-colors cursor-default">
                  <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${b.color} flex items-center justify-center text-white shadow-lg`}>
                    {b.icon}
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 text-center leading-tight">{b.label}</span>
                </div>
              ))}
            </div>

            {/* Satisfaction pill */}
            <div className="mt-4 flex items-center gap-3 rounded-full border border-green-500/25 bg-green-500/8 px-5 py-3">
              <div className="flex -space-x-1.5">
                {["#3b5af6", "#0ea5e9", "#8b5cf6", "#f43f5e"].map((c, i) => (
                  <div key={i} className="w-7 h-7 rounded-full border-2 border-[#060c1a] flex items-center justify-center text-[9px] font-black text-white"
                    style={{ background: c }}>
                    {["A", "B", "C", "D"][i]}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex gap-0.5 mb-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <svg key={s} className="w-3 h-3 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-[10px] font-semibold text-slate-300">98% client satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Stats strip ── */}
      <div className="relative z-10 border-t border-white/5 w-full">
        <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 divide-x divide-white/5">
          {stats.map((s) => (
            <div key={s.label} className="text-center px-6 py-2">
              <p className="text-3xl font-black text-white mb-1">{s.value}</p>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Bottom curve cutout ── */}
      <div className="relative z-10 h-16 w-full overflow-hidden">
        <svg viewBox="0 0 1440 64" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full h-full fill-[#f5f7ff] dark:fill-[#060c1a]">
          <path d="M0,64 L0,32 Q360,0 720,32 Q1080,64 1440,32 L1440,64 Z" />
        </svg>
      </div>
    </section>
  );
}
