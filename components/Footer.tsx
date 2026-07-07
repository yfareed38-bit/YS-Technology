// components/Footer.tsx
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";

const footerLinks = {
  services: [
    { label: "Web Development", href: "/services/web-development" },
    { label: "Mobile Apps", href: "/services/mobile-app-development" },
    { label: "AI & ML Solutions", href: "/services/ai-ml-solutions" },
    { label: "Cybersecurity", href: "/services/cybersecurity-threat-detection" },
    { label: "On-Demand Apps", href: "/services/on-demand-food-delivery" },
    { label: "View All Services", href: "/services", accent: true },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Technologies", href: "/technologies" },
    { label: "Industries", href: "/industries" },
    { label: "Careers", href: "/careers" },
  ],
  support: [
    { label: "Contact Us", href: "/contact" },
    { label: "Pricing & Packages", href: "/pricing" },
    { label: "FAQ & Support", href: "/faq" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "Blog & Insights", href: "/blog" },
    { label: "Privacy Policy", href: "/privacy" },
  ],
};

const socialLinks = [
  {
    name: "LinkedIn",
    href: "#",
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "#",
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    name: "Twitter",
    href: "#",
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.735-8.842L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    href: "#",
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) { setSubscribed(true); setEmail(""); }
  };

  return (
    <footer className="relative" style={{ background: "linear-gradient(180deg, #060c1a 0%, #04080f 100%)" }}>
      {/* Top gradient accent line */}
      <div className="h-px w-full" style={{ background: "linear-gradient(90deg, transparent, hsl(230,75%,55%), hsl(195,90%,50%), transparent)" }} />

      {/* Dot grid texture */}
      <div className="absolute inset-0 pointer-events-none bg-dot-grid opacity-30" />

      <div className="relative z-10">
        {/* ── Main Footer Grid ── */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 mb-14">

            {/* Brand Column — spans 2 cols */}
            <div className="lg:col-span-2">
              {/* Logo */}
              <Link href="/" className="inline-flex items-center gap-2.5 mb-6 group">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: "linear-gradient(135deg, hsl(230,75%,55%), hsl(195,90%,50%))" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                </div>
                <span className="text-xl font-black text-white tracking-tight">
                  YS <span className="gradient-text">Technology</span>
                </span>
              </Link>

              <p className="text-sm leading-relaxed text-slate-400 max-w-xs mb-6">
                Premium software engineering agency delivering Next.js development, enterprise applications,
                AI platforms, and global SEO — trusted across <strong className="text-slate-300">30+ countries</strong>.
              </p>

              {/* Contact info */}
              <div className="space-y-2.5 mb-7">
                {[
                  { icon: <PhoneIcon className="h-4 w-4" />, text: "+1 (234) 567-890", href: "tel:+1234567890" },
                  { icon: <EnvelopeIcon className="h-4 w-4" />, text: "hello@ystechnology.com", href: "mailto:hello@ystechnology.com" },
                  { icon: <MapPinIcon className="h-4 w-4" />, text: "New York, NY • Remote Worldwide", href: "#" },
                ].map((item) => (
                  <a key={item.text} href={item.href}
                    className="flex items-center gap-2.5 text-xs text-slate-500 hover:text-slate-300 transition group">
                    <span className="text-accent group-hover:text-accent shrink-0">{item.icon}</span>
                    {item.text}
                  </a>
                ))}
              </div>

              {/* Social icons */}
              <div className="flex gap-3">
                {socialLinks.map((s) => (
                  <a key={s.name} href={s.href} aria-label={s.name}
                    className="w-9 h-9 rounded-lg bg-white/4 border border-white/8 flex items-center justify-center text-slate-500 hover:text-white hover:bg-primary/15 hover:border-primary/30 transition-all duration-300">
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Services Column */}
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-5 pb-2 border-b border-white/5">
                Services
              </h3>
              <ul className="space-y-2.5">
                {footerLinks.services.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}
                      className={`text-sm transition ${link.accent ? "font-bold text-accent hover:underline" : "text-slate-500 hover:text-slate-200"}`}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Column */}
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-5 pb-2 border-b border-white/5">
                Company
              </h3>
              <ul className="space-y-2.5">
                {footerLinks.company.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-slate-500 hover:text-slate-200 transition">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support Column */}
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-5 pb-2 border-b border-white/5">
                Support
              </h3>
              <ul className="space-y-2.5">
                {footerLinks.support.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-slate-500 hover:text-slate-200 transition">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter Column */}
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-5 pb-2 border-b border-white/5">
                Newsletter
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed mb-5">
                Weekly insights on digital transformation, AI trends, and engineering best practices.
              </p>
              {subscribed ? (
                <div className="rounded-xl border border-green-500/25 bg-green-500/8 p-4 text-center">
                  <p className="text-sm font-bold text-green-400">🎉 You're subscribed!</p>
                  <p className="text-xs text-slate-500 mt-1">Check your inbox for confirmation.</p>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-2.5">
                  <input
                    type="email"
                    placeholder="Your email address"
                    required
                    className="w-full rounded-xl border border-white/8 bg-white/4 px-4 py-2.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <button type="submit"
                    className="w-full rounded-xl py-2.5 text-xs font-bold text-white transition hover:opacity-90 active:scale-95"
                    style={{ background: "linear-gradient(135deg, hsl(230,75%,55%), hsl(195,90%,50%))" }}>
                    Subscribe to Insights
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* ── Bottom Bar ── */}
          <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-600 text-center sm:text-left">
              © 2026 YS Technology. All rights reserved. Crafted with excellence.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              {[
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms of Service", href: "/terms" },
                { label: "Cookie Policy", href: "#" },
                { label: "Sitemap", href: "#" },
              ].map((l) => (
                <Link key={l.href} href={l.href}
                  className="text-xs text-slate-600 hover:text-slate-400 transition">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
