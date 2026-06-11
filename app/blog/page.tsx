// app/blog/page.tsx
"use client";

import { useState } from "react";
import Seo from "@/utils/seo";
import { blogPosts } from "@/data/blog";
import Link from "next/link";
import { CalendarIcon, ClockIcon } from "@heroicons/react/24/outline";

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Insights" },
    { id: "Development", label: "Engineering" },
    { id: "SEO & Marketing", label: "SEO & Marketing" },
    { id: "AI & Technology", label: "AI & ML" },
  ];

  const filtered = activeCategory === "all"
    ? blogPosts
    : blogPosts.filter((post) => post.category === activeCategory);

  return (
    <>
      <Seo
        title="Insights & Tech Blog – YS Technology"
        description="Read research documentation covering Next.js optimization, technical SEO setups, and database AI integration."
      />
      <section className="py-20 relative overflow-hidden">
        {/* Glow backdrop */}
        <div className="glow-blob bg-indigo-500 w-[500px] h-[500px] top-10 right-10" />

        <div className="container mx-auto px-4 max-w-5xl relative z-10">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-black mb-4">
              YS{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Insights & Tech Blog
              </span>
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
              Weekly industry research, engineering blueprints, and strategic search engine case files.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-5 py-2 text-xs font-bold uppercase transition duration-300 ${
                  activeCategory === cat.id
                    ? "bg-primary text-white shadow-md shadow-indigo-500/10"
                    : "bg-white hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-800"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Grid display */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="glass-panel interactive-card rounded-3xl p-8 border border-slate-200/60 dark:border-slate-800 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="rounded-full bg-primary-50 dark:bg-slate-900 border border-primary-100 dark:border-slate-800 text-xs font-bold text-primary dark:text-accent px-3 py-1">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-3 text-xs text-slate-400">
                      <div className="flex items-center gap-1">
                        <ClockIcon className="h-4 w-4" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-3 hover:text-primary transition leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400 mb-6 line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-slate-200/60 dark:border-slate-800/80 pt-4 mt-6">
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 dark:text-white">{post.author}</h4>
                    <p className="text-[10px] text-slate-400">{post.authorRole}</p>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-400">
                    <CalendarIcon className="h-4 w-4" />
                    <span>{post.date}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
