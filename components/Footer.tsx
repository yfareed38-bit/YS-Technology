// components/Footer.tsx
"use client";

import Link from "next/link";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="relative mt-20 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 py-16 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Info */}
          <div className="lg:col-span-2">
            <Link href="/" className="text-2xl font-extrabold tracking-tight text-slate-800 dark:text-white">
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                YS Technology
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-500 dark:text-slate-400 max-w-xs">
              Voted premium software engineering agency delivering Next.js development, custom enterprise applications, SEO management, and advanced AI platforms.
            </p>
            <div className="mt-6 flex gap-4">
              {/* Custom Social Icons */}
              {["github", "twitter", "linkedin", "whatsapp"].map((soc) => (
                <a
                  key={soc}
                  href="#"
                  className="rounded-full bg-slate-100 dark:bg-slate-900 p-2 hover:bg-primary hover:text-white dark:hover:bg-accent transition text-slate-400"
                  aria-label={soc}
                >
                  <span className="capitalize text-xs font-bold px-1">{soc[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Core Services */}
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-800 dark:text-white">
              Core Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href="/services/web-development" className="text-sm text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-white transition">
                  Web Development
                </Link>
              </li>
              <li>
                <Link href="/services/mobile-app-development" className="text-sm text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-white transition">
                  Mobile Apps
                </Link>
              </li>
              <li>
                <Link href="/services/ai-ml-solutions" className="text-sm text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-white transition">
                  AI & ML Solutions
                </Link>
              </li>
              <li>
                <Link href="/services/cybersecurity-threat-detection" className="text-sm text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-white transition">
                  Cybersecurity
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sm font-semibold text-primary dark:text-accent hover:underline">
                  View All Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: CSR & Experts */}
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-800 dark:text-white">
              Corporate Desk
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href="/services/it-staff-augmentation" className="text-sm text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-white transition">
                  Dedicated Hiring
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-white transition">
                  Social Initiatives
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-sm text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-white transition">
                  Careers Portal
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-sm text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-white transition">
                  FAQ & Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-800 dark:text-white">
              Join Insights
            </h3>
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Subscribe to receive weekly digital optimization metrics, SEO algorithms, and technology updates.
            </p>
            {subscribed ? (
              <p className="mt-4 text-sm text-green-600 font-bold">Subscribed successfully!</p>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex flex-col gap-2">
                <input
                  type="email"
                  placeholder="Enter email address"
                  required
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-2 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button
                  type="submit"
                  className="rounded-xl bg-gradient-to-r from-primary to-accent px-4 py-2 text-xs font-bold text-white hover:opacity-90 active:scale-95 transition"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-200 dark:border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400 dark:text-slate-500 text-center sm:text-left">
            &copy; 2026 YS Technology. Designed to show best website in the world. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy" className="text-xs text-slate-400 dark:text-slate-500 hover:underline">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-xs text-slate-400 dark:text-slate-500 hover:underline">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
