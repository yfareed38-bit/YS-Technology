// app/contact/page.tsx
"use client";

import LeadForm from "@/components/LeadForm";
import Seo from "@/utils/seo";
import PageBanner from "@/components/PageBanner";
import ScrollReveal from "@/components/ScrollReveal";
import { EnvelopeIcon, PhoneIcon, MapPinIcon, ClockIcon } from "@heroicons/react/24/outline";

const contacts = [
  { name: "General Inquiries", detail: "hello@ystechnology.com", icon: <EnvelopeIcon className="h-5 w-5" />, color: "from-blue-500 to-indigo-600" },
  { name: "Sales Desk", detail: "+1 (800) 555-0199", icon: <PhoneIcon className="h-5 w-5" />, color: "from-green-500 to-emerald-600" },
  { name: "Corporate Office", detail: "YS Technology Tower, Shahrah-e-Faisal, Karachi, Pakistan", icon: <MapPinIcon className="h-5 w-5" />, color: "from-violet-500 to-purple-600" },
  { name: "Business Hours", detail: "Monday – Friday: 9am – 6pm EST", icon: <ClockIcon className="h-5 w-5" />, color: "from-orange-500 to-amber-500" },
];

export default function ContactPage() {
  return (
    <>
      <Seo
        title="Contact Us – Get an Estimated Quote – YS Technology"
        description="Book a technical discovery call, request a site SEO audit, or submit project estimation parameters."
      />

      <PageBanner
        title="Let's Build Something Exceptional"
        accentWord="Exceptional"
        subtitle="Our engineering architects and technical marketers are available to audit your site or outline project scopes."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="py-20 bg-white dark:bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">

            {/* Contact Details Column */}
            <ScrollReveal direction="left">
              <div className="space-y-5">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-6">
                  Our <span className="gradient-text">Desk Channels</span>
                </h2>
                {contacts.map((c) => (
                  <div key={c.name}
                    className="flex items-start gap-4 p-5 rounded-2xl border border-slate-100 dark:border-white/6 bg-white dark:bg-navy-800 hover:border-primary/20 hover:shadow-brand-sm transition-all duration-300 group">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center text-white shrink-0 shadow-sm group-hover:scale-110 transition-transform`}>
                      {c.icon}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{c.name}</p>
                      <p className="text-sm text-slate-800 dark:text-slate-200 font-semibold mt-1 leading-snug">{c.detail}</p>
                    </div>
                  </div>
                ))}

                {/* Map placeholder */}
                <div className="mt-6 rounded-2xl overflow-hidden border border-slate-100 dark:border-white/6 bg-slate-100 dark:bg-navy-800 h-44 flex items-center justify-center">
                  <div className="text-center">
                    <MapPinIcon className="h-8 w-8 text-primary/40 dark:text-accent/40 mx-auto mb-2" />
                    <p className="text-xs text-slate-400">Karachi, Pakistan</p>
                    <p className="text-xs text-slate-500">Remote Worldwide</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Form Column */}
            <ScrollReveal direction="right" className="lg:col-span-2">
              <div className="lg:col-span-2">
                <LeadForm />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
