// components/Header.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  SunIcon,
  MoonIcon,
  Bars3Icon,
  XMarkIcon,
  ChevronDownIcon,
  PhoneIcon,
  EnvelopeIcon,
} from "@heroicons/react/24/outline";

const servicesMenu = [
  { label: "Web Design & Development", sub: "Next.js & custom platforms", href: "/services/web-development" },
  { label: "Mobile App Development", sub: "Flutter & iOS/Android apps", href: "/services/mobile-app-development" },
  { label: "AI & Machine Learning", sub: "Agentic systems & pipelines", href: "/services/ai-ml-solutions" },
  { label: "Cybersecurity", sub: "Auditing & threat response", href: "/services/cybersecurity-threat-detection" },
  { label: "On-Demand Apps", sub: "Taxi, food, grocery & more", href: "/services/on-demand-food-delivery" },
  { label: "eCommerce & Shopping Ads", sub: "Shopify & Google Shopping", href: "/services/ecommerce-shopping-ads" },
];

const hiringMenu = [
  { label: "React.js Developers", sub: "Next.js & SPA experts", href: "/services/hire-reactjs-developers" },
  { label: "Flutter Developers", sub: "iOS & Android cross-platform", href: "/services/hire-flutter-developers" },
  { label: "Python Developers", sub: "AI, backend & automation", href: "/services/hire-python-developers" },
  { label: "AI Developers", sub: "LLM, ML & AI engineering", href: "/services/hire-ai-developers" },
];

export default function Header() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile on route change
  useEffect(() => { setMobileMenuOpen(false); setMobileSection(null); }, [pathname]);

  const isActive = (p: string) => pathname === p || pathname.startsWith(p + "/");

  if (!mounted) return null;

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* ─── Top Info Bar ─── */}
      <div className="info-bar">
        <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-6">
            <a href="tel:+1234567890" className="flex items-center gap-1.5 hover:text-white transition">
              <PhoneIcon className="h-3.5 w-3.5 text-accent" />
              <span>+1 (234) 567-890</span>
            </a>
            <a href="mailto:hello@ystechnology.com" className="flex items-center gap-1.5 hover:text-white transition">
              <EnvelopeIcon className="h-3.5 w-3.5 text-accent" />
              <span>hello@ystechnology.com</span>
            </a>
          </div>
          <div className="flex items-center gap-4 text-slate-500">
            <span className="text-xs">Mon–Fri: 9am–6pm EST</span>
            {["LinkedIn", "GitHub", "Twitter"].map((s) => (
              <a key={s} href="#" className="text-xs hover:text-white transition font-semibold">{s}</a>
            ))}
          </div>
        </div>
      </div>

      {/* ─── Main Navigation ─── */}
      <div
        className={`w-full transition-all duration-300 ${
          scrolled
            ? "bg-[#060c1a]/98 shadow-2xl shadow-black/30 backdrop-blur-xl"
            : "bg-[#060c1a]/95 backdrop-blur-md"
        } border-b border-white/5`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-[72px] items-center justify-between">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group shrink-0">
              {/* Icon mark */}
              <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: "linear-gradient(135deg, hsl(230,75%,55%), hsl(195,90%,50%))" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
              </div>
              <span className="text-xl font-black tracking-tight text-white group-hover:opacity-90 transition">
                YS <span className="gradient-text">Technology</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">

              {/* Services Dropdown */}
              <div className="relative group">
                <button className={`flex items-center gap-1 px-4 py-2 text-sm font-semibold rounded-lg transition duration-200 ${
                  isActive("/services") ? "text-accent" : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}>
                  Services
                  <ChevronDownIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180" />
                </button>
                <div className="absolute top-full left-0 z-50 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <div className="w-80 rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border border-white/8"
                    style={{ background: "rgba(10,18,40,0.98)", backdropFilter: "blur(20px)" }}>
                    <div className="px-4 pt-4 pb-2">
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">IT & Tech Services</p>
                    </div>
                    <div className="p-2">
                      {servicesMenu.map((item) => (
                        <Link key={item.href} href={item.href}
                          className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/5 transition group/item">
                          <div className="mt-0.5 w-7 h-7 rounded-lg bg-primary/15 flex items-center justify-center shrink-0">
                            <div className="w-2 h-2 rounded-full bg-primary" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-200 group-hover/item:text-white transition">{item.label}</p>
                            <p className="text-xs text-slate-500">{item.sub}</p>
                          </div>
                        </Link>
                      ))}
                      <div className="mt-2 pt-2 border-t border-white/5 px-3 pb-2">
                        <Link href="/services" className="text-xs font-bold text-accent hover:underline">
                          View All 40+ Services →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hire Experts Dropdown */}
              <div className="relative group">
                <button className={`flex items-center gap-1 px-4 py-2 text-sm font-semibold rounded-lg transition duration-200 ${
                  isActive("/services/hire") ? "text-accent" : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}>
                  Hire Experts
                  <ChevronDownIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180" />
                </button>
                <div className="absolute top-full left-0 z-50 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <div className="w-72 rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border border-white/8"
                    style={{ background: "rgba(10,18,40,0.98)", backdropFilter: "blur(20px)" }}>
                    <div className="px-4 pt-4 pb-2">
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Dedicated Developer Hiring</p>
                    </div>
                    <div className="p-2">
                      {hiringMenu.map((item) => (
                        <Link key={item.href} href={item.href}
                          className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/5 transition group/item">
                          <div className="mt-0.5 w-7 h-7 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                            <div className="w-2 h-2 rounded-full bg-accent" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-200 group-hover/item:text-white transition">{item.label}</p>
                            <p className="text-xs text-slate-500">{item.sub}</p>
                          </div>
                        </Link>
                      ))}
                      <div className="mt-2 pt-2 border-t border-white/5 px-3 pb-2">
                        <Link href="/services?category=hire-developers" className="text-xs font-bold text-accent hover:underline">
                          View All 14 Developer Roles →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {[
                { href: "/portfolio", label: "Portfolio" },
                { href: "/technologies", label: "Technologies" },
                { href: "/pricing", label: "Pricing" },
                { href: "/blog", label: "Insights" },
                { href: "/about", label: "About" },
              ].map(({ href, label }) => (
                <Link key={href} href={href}
                  className={`px-4 py-2 text-sm font-semibold rounded-lg transition duration-200 ${
                    isActive(href) ? "text-accent" : "text-slate-300 hover:text-white hover:bg-white/5"
                  }`}>
                  {label}
                </Link>
              ))}
            </nav>

            {/* Right Controls */}
            <div className="flex items-center gap-3">
              {/* Theme toggle */}
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="hidden sm:flex items-center justify-center w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition"
                aria-label="Toggle theme"
              >
                {theme === "dark"
                  ? <SunIcon className="h-4.5 w-4.5" />
                  : <MoonIcon className="h-4.5 w-4.5" />
                }
              </button>

              {/* CTA */}
              <Link href="/contact"
                className="hidden lg:inline-flex items-center gap-2 btn-primary text-xs px-5 py-2.5">
                Get a Quote
              </Link>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden flex items-center justify-center w-9 h-9 rounded-lg bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen
                  ? <XMarkIcon className="h-5 w-5" />
                  : <Bars3Icon className="h-5 w-5" />
                }
              </button>
            </div>
          </div>
        </div>

        {/* ─── Mobile Drawer ─── */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/5 animate-fade-in"
            style={{ background: "rgba(6,12,26,0.99)", backdropFilter: "blur(20px)" }}>
            <nav className="px-4 py-6 flex flex-col gap-2">
              <MobileNavItem label="Services" expanded={mobileSection === "services"}
                onToggle={() => setMobileSection(mobileSection === "services" ? null : "services")}>
                {servicesMenu.map((item) => (
                  <Link key={item.href} href={item.href}
                    className="block pl-4 py-2 text-sm text-slate-400 hover:text-white transition">
                    {item.label}
                  </Link>
                ))}
                <Link href="/services" className="block pl-4 py-2 text-sm font-bold text-accent">
                  View All Services →
                </Link>
              </MobileNavItem>

              <MobileNavItem label="Hire Experts" expanded={mobileSection === "hire"}
                onToggle={() => setMobileSection(mobileSection === "hire" ? null : "hire")}>
                {hiringMenu.map((item) => (
                  <Link key={item.href} href={item.href}
                    className="block pl-4 py-2 text-sm text-slate-400 hover:text-white transition">
                    {item.label}
                  </Link>
                ))}
              </MobileNavItem>

              {[
                { href: "/portfolio", label: "Portfolio" },
                { href: "/technologies", label: "Technologies" },
                { href: "/pricing", label: "Pricing" },
                { href: "/blog", label: "Insights" },
                { href: "/about", label: "About" },
                { href: "/careers", label: "Careers" },
                { href: "/faq", label: "FAQ" },
              ].map(({ href, label }) => (
                <Link key={href} href={href}
                  className={`px-3 py-2.5 rounded-xl text-sm font-semibold transition ${
                    isActive(href) ? "text-accent bg-white/5" : "text-slate-300 hover:text-white hover:bg-white/5"
                  }`}>
                  {label}
                </Link>
              ))}

              <div className="pt-4 border-t border-white/5 flex gap-3">
                <Link href="/contact"
                  className="flex-1 text-center btn-primary text-xs py-3 rounded-xl">
                  Get a Quote
                </Link>
                <button
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className="flex items-center justify-center w-12 h-12 rounded-xl bg-white/5 text-slate-300"
                >
                  {theme === "dark" ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

function MobileNavItem({
  label,
  expanded,
  onToggle,
  children,
}: {
  label: string;
  expanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-300 hover:text-white hover:bg-white/5 transition"
      >
        {label}
        <ChevronDownIcon className={`h-4 w-4 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} />
      </button>
      {expanded && (
        <div className="mt-1 ml-3 pl-3 border-l border-white/10 animate-fade-in">
          {children}
        </div>
      )}
    </div>
  );
}
