// app/contact/page.tsx
"use client";

import LeadForm from "@/components/LeadForm";
import Seo from "@/utils/seo";
import { EnvelopeIcon, PhoneIcon, MapPinIcon } from "@heroicons/react/24/outline";

export default function ContactPage() {
  const contacts = [
    { name: "General Inquiries", detail: "hello@ystechnology.com", icon: <EnvelopeIcon className="h-5 w-5 text-primary" /> },
    { name: "Sales Desk", detail: "+1 (800) 555-0199", icon: <PhoneIcon className="h-5 w-5 text-accent" /> },
    { name: "Corporate Office", detail: "YS Technology Tower, Shahrah-e-Faisal, Karachi, Pakistan", icon: <MapPinIcon className="h-5 w-5 text-indigo-400" /> },
  ];

  return (
    <>
      <Seo
        title="Contact Us – Get an Estimated Quote"
        description="Book a technical discovery call, request a site SEO audit, or submit project estimation parameters."
      />
      <section className="py-20 relative overflow-hidden">
        {/* Glow backdrop blob */}
        <div className="glow-blob bg-indigo-500 w-[500px] h-[500px] top-10 left-10" />

        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="text-center mb-16">
            <span className="text-xs font-black uppercase tracking-wider text-primary dark:text-accent">
              Connect With Us
            </span>
            <h1 className="text-4xl md:text-5xl font-black mb-4">
              Let's Build Something{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Exceptional
              </span>
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
              Our engineering architects and technical marketers are available to audit your site or outline project scopes.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            {/* Contact Details Column */}
            <div className="lg:col-span-1 space-y-6">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">
                Our Desk Channels
              </h2>
              {contacts.map((c) => (
                <div
                  key={c.name}
                  className="glass-panel rounded-2xl p-6 border border-slate-200/60 dark:border-slate-800 flex items-start gap-4"
                >
                  <div className="rounded-xl p-2.5 bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 shrink-0">
                    {c.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">
                      {c.name}
                    </h3>
                    <p className="text-base text-slate-800 dark:text-slate-200 font-bold mt-1 leading-snug">
                      {c.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Form Column */}
            <div className="lg:col-span-2">
              <LeadForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
