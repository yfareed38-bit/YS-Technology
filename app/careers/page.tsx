// app/careers/page.tsx
"use client";

import { useState } from "react";
import Seo from "@/utils/seo";
import { jobOpenings } from "@/data/careers";
import { CheckCircleIcon } from "@heroicons/react/20/solid";

export default function CareersPage() {
  const [selectedJob, setSelectedJob] = useState<any | null>(null);
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    portfolio: "",
    resume: "",
  });

  const handleApply = (job: any) => {
    setSelectedJob(job);
    setApplicationSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setApplicationSubmitted(true);
    setForm({ name: "", email: "", portfolio: "", resume: "" });
    setTimeout(() => {
      setSelectedJob(null);
    }, 2500);
  };

  const benefits = [
    "100% Remote & Hybrid Work Models",
    "Competitive Market Salaries & Annual Performance Bonuses",
    "Company-sponsored Cloud & Coding Certifications (AWS, MS)",
    "Comprehensive Health & Outpatient Medical Coverage",
    "Flexible Time Off & Bi-annual Team Retreats",
  ];

  return (
    <>
      <Seo
        title="Careers – Join YS Technology"
        description="Explore engineering, SEO, and marketing job openings. Work remotely on world-class projects."
      />
      <section className="py-20 relative overflow-hidden">
        {/* Backdrop glow */}
        <div className="glow-blob bg-indigo-500 w-[500px] h-[500px] top-10 left-10" />

        <div className="container mx-auto px-4 max-w-5xl relative z-10">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-black mb-4">
              Join Our{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Engineering Team
              </span>
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
              Build the future of digital software with an international group of senior architects, designers, and marketers.
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="glass-panel rounded-3xl p-8 mb-16 border border-slate-200/60 dark:border-slate-800">
            <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">
              Why Engineers Choose YS Technology
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-3">
                  <CheckCircleIcon className="h-6 w-6 text-primary dark:text-accent shrink-0" />
                  <span className="text-sm text-slate-600 dark:text-slate-300 font-semibold">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Job Openings List */}
          <div className="space-y-6">
            <h2 className="text-3xl font-extrabold mb-8 text-slate-800 dark:text-white">
              Active Openings
            </h2>
            {jobOpenings.map((job) => (
              <div
                key={job.id}
                className="glass-panel rounded-3xl p-8 border border-slate-200/60 dark:border-slate-800 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                  <div>
                    <span className="rounded-full bg-primary-50 dark:bg-slate-900 border border-primary-100 dark:border-slate-800 text-xs font-bold text-primary dark:text-accent px-3.5 py-1">
                      {job.department}
                    </span>
                    <h3 className="text-2xl font-bold text-slate-800 dark:text-white mt-2">
                      {job.title}
                    </h3>
                    <div className="flex gap-4 mt-2 text-xs text-slate-400 dark:text-slate-500 font-bold">
                      <span>{job.location}</span>
                      <span>•</span>
                      <span>{job.type}</span>
                      <span>•</span>
                      <span>{job.experience}</span>
                    </div>
                  </div>
                  <div>
                    <button
                      onClick={() => handleApply(job)}
                      className="w-full md:w-auto rounded-xl bg-primary text-white hover:scale-105 active:scale-95 px-6 py-3 text-sm font-bold shadow-lg shadow-indigo-500/10 transition"
                    >
                      Apply for Role
                    </button>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400 mb-6">
                  {job.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-300 mb-3">
                      Requirements
                    </h4>
                    <ul className="list-disc list-inside space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                      {job.requirements.map((req) => (
                        <li key={req}>{req}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-300 mb-3">
                      Key Responsibilities
                    </h4>
                    <ul className="list-disc list-inside space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                      {job.responsibilities.map((resp) => (
                        <li key={resp}>{resp}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Job Application Modal */}
          {selectedJob && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
              <div className="glass-panel w-full max-w-lg rounded-3xl p-8 border border-white/20 shadow-2xl relative">
                <button
                  onClick={() => setSelectedJob(null)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 dark:hover:text-white font-extrabold text-xl p-2"
                >
                  ✕
                </button>

                {applicationSubmitted ? (
                  <div className="text-center py-12">
                    <CheckCircleIcon className="h-16 w-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">
                      Application Submitted!
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      Thank you for applying. Our recruiting desk will contact you within 48 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-1">
                      Apply: {selectedJob.title}
                    </h3>
                    <p className="text-xs text-slate-400 mb-4">{selectedJob.department} desk</p>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Name</label>
                      <input
                        type="text"
                        required
                        className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm text-slate-800 dark:text-white focus:outline-none"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Email</label>
                      <input
                        type="email"
                        required
                        className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm text-slate-800 dark:text-white focus:outline-none"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">
                        Resume / Portfolio Link
                      </label>
                      <input
                        type="url"
                        placeholder="Google Drive, Dropbox, or Github link"
                        required
                        className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm text-slate-800 dark:text-white focus:outline-none"
                        value={form.resume}
                        onChange={(e) => setForm({ ...form, resume: e.target.value })}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">
                        Cover Note (Optional)
                      </label>
                      <textarea
                        rows={3}
                        className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm text-slate-800 dark:text-white focus:outline-none"
                        value={form.portfolio}
                        onChange={(e) => setForm({ ...form, portfolio: e.target.value })}
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-xl bg-gradient-to-r from-primary to-accent py-3 text-sm font-bold text-white shadow-lg"
                    >
                      Submit Application
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
