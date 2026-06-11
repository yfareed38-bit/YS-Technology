// components/LeadForm.tsx
"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";

function LeadFormContent() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    budget: "",
    message: "",
  });

  useEffect(() => {
    const typeParam = searchParams.get("type");
    const budgetParam = searchParams.get("budget");
    if (typeParam || budgetParam) {
      setForm((prev) => ({
        ...prev,
        budget: budgetParam ? `$${budgetParam}` : "",
        message: typeParam ? `I would like to request an audit/quote for an ${typeParam} project.` : "",
      }));
    }
  }, [searchParams]);

  const [status, setStatus] = useState<{
    type: "idle" | "loading" | "success" | "error";
    message?: string;
  }>({ type: "idle" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: "loading" });
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Network response was not ok");
      setStatus({
        type: "success",
        message: "Thank you! Our engineering lead will contact you soon.",
      });
      setForm({ name: "", email: "", phone: "", budget: "", message: "" });
    } catch (err) {
      setStatus({
        type: "error",
        message: "Oops! Something went wrong. Please try again.",
      });
    }
  };

  return (
    <div className="w-full">
      <form
        onSubmit={handleSubmit}
        className="bg-white/40 dark:bg-slate-900/40 rounded-3xl p-8 border border-slate-200/60 dark:border-slate-800 shadow-xl space-y-4"
      >
        <div>
          <label className="block text-xs font-bold text-slate-500 mb-1">Full Name</label>
          <input
            type="text"
            name="name"
            required
            className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
            value={form.name}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 mb-1">Email Address</label>
          <input
            type="email"
            name="email"
            required
            className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 mb-1">Phone Number</label>
          <input
            type="tel"
            name="phone"
            className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
            value={form.phone}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 mb-1">Estimated Budget (USD)</label>
          <input
            type="text"
            name="budget"
            className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
            value={form.budget}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 mb-1">Your Message / Requirements</label>
          <textarea
            name="message"
            rows={4}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
            value={form.message}
            onChange={handleChange}
          />
        </div>

        <button
          type="submit"
          disabled={status.type === "loading"}
          className="w-full rounded-xl bg-gradient-to-r from-primary to-accent hover:scale-105 active:scale-95 py-3 text-sm font-bold text-white shadow-lg disabled:opacity-50 transition duration-300"
        >
          {status.type === "loading" ? "Sending…" : "Send Message"}
        </button>

        {status.type === "success" && (
          <p className="text-green-600 font-bold text-sm mt-2 text-center">{status.message}</p>
        )}
        {status.type === "error" && (
          <p className="text-red-650 font-bold text-sm mt-2 text-center">{status.message}</p>
        )}
      </form>
    </div>
  );
}

export default function LeadForm() {
  return (
    <Suspense fallback={<div className="text-center py-12 text-slate-500">Loading form parameters...</div>}>
      <LeadFormContent />
    </Suspense>
  );
}
