// app/careers/page.tsx
"use client";

import { useState } from "react";
import Seo from "@/utils/seo";
import PageBanner from "@/components/PageBanner";
import ScrollReveal from "@/components/ScrollReveal";
import { jobOpenings } from "@/data/careers";
import { CheckCircleIcon } from "@heroicons/react/20/solid";
import {
  BriefcaseIcon,
  MapPinIcon,
  ClockIcon,
  AcademicCapIcon,
  XMarkIcon,
  CheckIcon,
} from "@heroicons/react/24/outline";

const departmentColors: Record<string, string> = {
  "Engineering":    "from-blue-500 to-indigo-600",
  "SEO & Marketing":"from-orange-500 to-amber-500",
  "Design":         "from-rose-500 to-pink-600",
  "Management":     "from-violet-500 to-purple-600",
};

const benefits = [
  { icon: "🌍", title: "100% Remote & Hybrid", desc: "Work from anywhere in the world on flexible schedules." },
  { icon: "💰", title: "Competitive Salaries", desc: "Market-rate pay plus annual performance bonuses." },
  { icon: "📜", title: "Cloud Certifications", desc: "Company-sponsored AWS, Azure, GCP and coding certs." },
  { icon: "🏥", title: "Health Coverage", desc: "Comprehensive health and outpatient medical coverage." },
  { icon: "🏖️", title: "Flexible Time Off", desc: "Generous PTO policy and bi-annual team retreats." },
  { icon: "🚀", title: "Career Growth", desc: "Clear promotion paths and mentoring from senior engineers." },
];

export default function CareersPage() {
  const [selectedJob, setSelectedJob] = useState<any | null>(null);
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", portfolio: "", resume: "" });

  const handleApply = (job: any) => {
    setSelectedJob(job);
    setApplicationSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setApplicationSubmitted(true);
    setForm({ name: "", email: "", portfolio: "", resume: "" });
    setTimeout(() => setSelectedJob(null), 2500);
  };

  return (
    <>
      <Seo
        title="Careers – Join YS Technology"
        description="Explore engineering, SEO, and marketing job openings. Work remotely on world-class projects."
      />

      <PageBanner
        title="Join Our Engineering Team"
        accentWord="Engineering Team"
        subtitle="Build the future of digital software with an international group of senior architects, designers, and marketers."
        breadcrumbs={[{ label: "Careers" }]}
      />

      {/* Benefits Grid */}
      <section className="py-20 bg-white dark:bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="tag-badge mb-4 inline-flex">Why Join Us</span>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white">
                Why Engineers <span className="gradient-text">Choose Us</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((b, i) => (
              <ScrollReveal key={b.title} delay={i * 70}>
                <div className="service-card group h-full">
                  <div className="service-card-accent" />
                  <div className="text-3xl mb-4">{b.icon}</div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white mb-2">{b.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{b.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Job Openings */}
      <section className="py-20 bg-slate-50 dark:bg-[#060c1a]">
        <div className="max-w-5xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="tag-badge mb-4 inline-flex">Open Positions</span>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white">
                Active <span className="gradient-text">Openings</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="space-y-5">
            {jobOpenings.map((job, i) => {
              const color = departmentColors[job.department] || "from-slate-500 to-slate-600";
              return (
                <ScrollReveal key={job.id} delay={i * 80}>
                  <div className="service-card group">
                    <div className="service-card-accent" />
                    {/* Header row */}
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                      <div>
                        <div className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${color} text-white text-xs font-bold px-3 py-1 mb-3`}>
                          <BriefcaseIcon className="h-3.5 w-3.5" />
                          {job.department}
                        </div>
                        <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2">{job.title}</h3>
                        <div className="flex flex-wrap gap-3 text-xs text-slate-400 font-semibold">
                          <span className="flex items-center gap-1"><MapPinIcon className="h-3.5 w-3.5" />{job.location}</span>
                          <span className="flex items-center gap-1"><ClockIcon className="h-3.5 w-3.5" />{job.type}</span>
                          <span className="flex items-center gap-1"><AcademicCapIcon className="h-3.5 w-3.5" />{job.experience}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => handleApply(job)}
                        className="btn-primary text-sm whitespace-nowrap shrink-0">
                        Apply for Role
                      </button>
                    </div>

                    <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400 mb-6">{job.description}</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-slate-100 dark:border-white/5">
                      <div>
                        <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3">Requirements</h4>
                        <ul className="space-y-2">
                          {job.requirements.map((req) => (
                            <li key={req} className="flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400">
                              <CheckIcon className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{req}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3">Key Responsibilities</h4>
                        <ul className="space-y-2">
                          {job.responsibilities.map((resp) => (
                            <li key={resp} className="flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400">
                              <CheckIcon className="h-3.5 w-3.5 text-primary/60 dark:text-accent/60 shrink-0 mt-0.5" />{resp}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Application Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-lg rounded-2xl border border-white/10 bg-white dark:bg-navy-800 shadow-2xl p-8">
            <button
              onClick={() => setSelectedJob(null)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/20 transition">
              <XMarkIcon className="h-4 w-4" />
            </button>

            {applicationSubmitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-4">
                  <CheckCircleIcon className="h-9 w-9 text-green-500" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Application Submitted!</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Thank you for applying. Our recruiting desk will contact you within 48 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-1">Apply: {selectedJob.title}</h3>
                  <p className="text-xs text-slate-400">{selectedJob.department} desk</p>
                </div>

                {[
                  { label: "Full Name", key: "name", type: "text", placeholder: "John Smith" },
                  { label: "Email Address", key: "email", type: "email", placeholder: "john@example.com" },
                  { label: "Resume / Portfolio Link", key: "resume", type: "url", placeholder: "Google Drive, Dropbox, or GitHub link" },
                ].map((field) => (
                  <div key={field.key}>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">{field.label}</label>
                    <input
                      type={field.type}
                      required
                      placeholder={field.placeholder}
                      className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 px-4 py-2.5 text-sm text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-primary/40 dark:focus:border-accent/30 transition"
                      value={(form as any)[field.key]}
                      onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    />
                  </div>
                ))}

                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">Cover Note (Optional)</label>
                  <textarea
                    rows={3}
                    className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 px-4 py-2.5 text-sm text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-primary/40 dark:focus:border-accent/30 transition resize-none"
                    value={form.portfolio}
                    onChange={(e) => setForm({ ...form, portfolio: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn-primary w-full justify-center text-sm">
                  Submit Application
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
