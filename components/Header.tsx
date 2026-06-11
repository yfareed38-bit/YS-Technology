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
} from "@heroicons/react/24/outline";

export default function Header() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  const closeAll = () => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const toggleDropdown = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  const isLinkActive = (path: string) => pathname === path;

  if (!mounted) return null;

  return (
    <header className="sticky top-0 z-50 w-full glass-panel shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            onClick={closeAll}
            className="flex items-center gap-2 text-2xl font-extrabold tracking-tight text-primary hover:opacity-90 dark:text-white"
          >
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              YS Technology
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {/* Services Dropdown */}
            <div className="relative group">
              <button
                className="flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-primary dark:text-slate-200 dark:hover:text-white transition duration-200 py-2"
                onClick={() => toggleDropdown("services")}
              >
                Services
                <ChevronDownIcon className="h-4 w-4 transition-transform group-hover:rotate-180" />
              </button>

              <div className="absolute top-full -left-10 z-50 mt-1 w-80 rounded-2xl bg-white/95 dark:bg-slate-900/95 p-4 shadow-xl ring-1 ring-black/5 backdrop-blur-xl transition-all duration-300 opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0">
                <div className="grid gap-4">
                  <div className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider px-2">
                    IT & Tech Services
                  </div>
                  <Link
                    href="/services/web-development"
                    className="block rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  >
                    <p className="text-sm font-semibold text-slate-800 dark:text-white">Web Design & Dev</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Next.js & custom platforms</p>
                  </Link>
                  <Link
                    href="/services/mobile-app-development"
                    className="block rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  >
                    <p className="text-sm font-semibold text-slate-800 dark:text-white">Mobile Development</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Flutter & iOS/Android apps</p>
                  </Link>
                  <Link
                    href="/services/ai-ml-solutions"
                    className="block rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  >
                    <p className="text-sm font-semibold text-slate-800 dark:text-white">AI & Machine Learning</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Agentic systems & pipelines</p>
                  </Link>
                  <Link
                    href="/services/cybersecurity-threat-detection"
                    className="block rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  >
                    <p className="text-sm font-semibold text-slate-800 dark:text-white">Cybersecurity</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Auditing & threat response</p>
                  </Link>
                  <Link
                    href="/services"
                    className="block text-center text-xs font-bold text-primary hover:underline pt-2 border-t border-slate-100 dark:border-slate-800"
                  >
                    View All 12 Services
                  </Link>
                </div>
              </div>
            </div>

            {/* Experts & Hiring */}
            <div className="relative group">
              <button
                className="flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-primary dark:text-slate-200 dark:hover:text-white transition duration-200 py-2"
                onClick={() => toggleDropdown("hiring")}
              >
                Hire Experts
                <ChevronDownIcon className="h-4 w-4 transition-transform group-hover:rotate-180" />
              </button>

              <div className="absolute top-full left-0 z-50 mt-1 w-72 rounded-2xl bg-white/95 dark:bg-slate-900/95 p-4 shadow-xl ring-1 ring-black/5 backdrop-blur-xl transition-all duration-300 opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0">
                <div className="grid gap-3">
                  <div className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider px-2">
                    Dedicated Staff
                  </div>
                  <Link
                    href="/services/it-staff-augmentation"
                    className="block rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  >
                    <p className="text-sm font-semibold text-slate-800 dark:text-white">SEO Consultants</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">International & Local Experts</p>
                  </Link>
                  <Link
                    href="/services/it-staff-augmentation"
                    className="block rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  >
                    <p className="text-sm font-semibold text-slate-800 dark:text-white">Dedicated Developers</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">ASP.NET, Node & Frontend experts</p>
                  </Link>
                </div>
              </div>
            </div>

            <Link
              href="/portfolio"
              className={`text-sm font-semibold transition duration-200 ${
                isLinkActive("/portfolio")
                  ? "text-primary dark:text-accent"
                  : "text-slate-700 hover:text-primary dark:text-slate-200 dark:hover:text-white"
              }`}
            >
              Portfolio
            </Link>

            <Link
              href="/technologies"
              className={`text-sm font-semibold transition duration-200 ${
                isLinkActive("/technologies")
                  ? "text-primary dark:text-accent"
                  : "text-slate-700 hover:text-primary dark:text-slate-200 dark:hover:text-white"
              }`}
            >
              Technologies
            </Link>

            <Link
              href="/pricing"
              className={`text-sm font-semibold transition duration-200 ${
                isLinkActive("/pricing")
                  ? "text-primary dark:text-accent"
                  : "text-slate-700 hover:text-primary dark:text-slate-200 dark:hover:text-white"
              }`}
            >
              Pricing
            </Link>

            <Link
              href="/blog"
              className={`text-sm font-semibold transition duration-200 ${
                isLinkActive("/blog")
                  ? "text-primary dark:text-accent"
                  : "text-slate-700 hover:text-primary dark:text-slate-200 dark:hover:text-white"
              }`}
            >
              Insights
            </Link>

            <Link
              href="/about"
              className={`text-sm font-semibold transition duration-200 ${
                isLinkActive("/about")
                  ? "text-primary dark:text-accent"
                  : "text-slate-700 hover:text-primary dark:text-slate-200 dark:hover:text-white"
              }`}
            >
              About
            </Link>

            <Link
              href="/careers"
              className={`text-sm font-semibold transition duration-200 ${
                isLinkActive("/careers")
                  ? "text-primary dark:text-accent"
                  : "text-slate-700 hover:text-primary dark:text-slate-200 dark:hover:text-white"
              }`}
            >
              Careers
            </Link>

            <Link
              href="/faq"
              className={`text-sm font-semibold transition duration-200 ${
                isLinkActive("/faq")
                  ? "text-primary dark:text-accent"
                  : "text-slate-700 hover:text-primary dark:text-slate-200 dark:hover:text-white"
              }`}
            >
              FAQ
            </Link>
          </nav>

          {/* Theme toggler & CTA buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-full p-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-yellow-400 transition"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <SunIcon className="h-5 w-5" />
              ) : (
                <MoonIcon className="h-5 w-5" />
              )}
            </button>
            <Link
              href="/contact"
              className="rounded-full bg-gradient-to-r from-primary to-accent hover:scale-105 active:scale-95 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 transition duration-300"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex lg:hidden items-center gap-4">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-full p-2 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-yellow-400"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <SunIcon className="h-5 w-5" />
              ) : (
                <MoonIcon className="h-5 w-5" />
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-full p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Menu"
            >
              {mobileMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl px-4 py-6 shadow-inner animate-in fade-in duration-200">
          <nav className="flex flex-col gap-4">
            <Link
              href="/services"
              onClick={closeAll}
              className="text-base font-bold text-slate-900 dark:text-white"
            >
              All Services
            </Link>
            <Link
              href="/portfolio"
              onClick={closeAll}
              className="text-base font-bold text-slate-900 dark:text-white"
            >
              Portfolio
            </Link>
            <Link
              href="/technologies"
              onClick={closeAll}
              className="text-base font-bold text-slate-900 dark:text-white"
            >
              Technologies
            </Link>
            <Link
              href="/pricing"
              onClick={closeAll}
              className="text-base font-bold text-slate-900 dark:text-white"
            >
              Pricing
            </Link>
            <Link
              href="/blog"
              onClick={closeAll}
              className="text-base font-bold text-slate-900 dark:text-white"
            >
              Insights
            </Link>
            <Link
              href="/about"
              onClick={closeAll}
              className="text-base font-bold text-slate-900 dark:text-white"
            >
              About Us
            </Link>
            <Link
              href="/careers"
              onClick={closeAll}
              className="text-base font-bold text-slate-900 dark:text-white"
            >
              Careers
            </Link>
            <Link
              href="/faq"
              onClick={closeAll}
              className="text-base font-bold text-slate-900 dark:text-white"
            >
              FAQ
            </Link>
            <Link
              href="/contact"
              onClick={closeAll}
              className="mt-4 text-center rounded-xl bg-gradient-to-r from-primary to-accent py-3 text-sm font-bold text-white"
            >
              Contact Us
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
