// app/blog/page.tsx
"use client";

import { useState } from "react";
import Seo from "@/utils/seo";
import PageBanner from "@/components/PageBanner";
import ScrollReveal from "@/components/ScrollReveal";
import { blogPosts } from "@/data/blog";
import Link from "next/link";
import { CalendarIcon, ClockIcon, ArrowRightIcon } from "@heroicons/react/24/outline";

const categoryColors: Record<string, string> = {
  "Development":      "from-blue-500 to-indigo-600",
  "SEO & Marketing":  "from-orange-500 to-amber-500",
  "AI & Technology":  "from-violet-500 to-purple-600",
};

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { id: "all",              label: "All Insights" },
    { id: "Development",      label: "Engineering" },
    { id: "SEO & Marketing",  label: "SEO & Marketing" },
    { id: "AI & Technology",  label: "AI & ML" },
  ];

  const filtered = activeCategory === "all"
    ? blogPosts
    : blogPosts.filter((post) => post.category === activeCategory);

  const featuredPost = filtered[0];
  const rest = filtered.slice(1);

  return (
    <>
      <Seo
        title="Insights & Tech Blog – YS Technology"
        description="Read research documentation covering Next.js optimization, technical SEO setups, and database AI integration."
      />

      <PageBanner
        title="Insights & Tech Blog"
        accentWord="Tech Blog"
        subtitle="Weekly industry research, engineering blueprints, and strategic search engine case files from our senior team."
        breadcrumbs={[{ label: "Blog" }]}
      />

      <section className="py-20 bg-white dark:bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          {/* Category Filters */}
          <ScrollReveal>
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-full px-5 py-2 text-sm font-bold transition-all duration-300 border ${
                    activeCategory === cat.id
                      ? "bg-gradient-to-r from-primary to-accent text-white border-transparent shadow-brand-sm"
                      : "border-slate-200 dark:border-white/8 bg-white dark:bg-white/3 text-slate-600 dark:text-slate-400 hover:border-primary/25 hover:text-primary dark:hover:text-accent"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Featured Post */}
          {featuredPost && (
            <ScrollReveal>
              <Link href={`/blog/${featuredPost.slug}`}
                className="group flex flex-col md:flex-row gap-8 p-8 rounded-2xl border border-slate-100 dark:border-white/6 bg-white dark:bg-navy-800 hover:border-primary/20 hover:shadow-brand-lg transition-all duration-300 mb-10">
                {/* Featured label + category */}
                <div className="md:w-1/2 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-5">
                      <span className="tag-badge">Featured</span>
                      <span className={`tag-badge bg-gradient-to-r ${categoryColors[featuredPost.category] || "from-slate-400 to-slate-600"} text-white border-transparent`}>
                        {featuredPost.category}
                      </span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white mb-4 group-hover:text-primary dark:group-hover:text-accent transition-colors leading-snug">
                      {featuredPost.title}
                    </h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">{featuredPost.excerpt}</p>
                  </div>
                  <div className="flex items-center gap-4 mt-6 pt-5 border-t border-slate-100 dark:border-white/5">
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{featuredPost.author}</p>
                      <p className="text-xs text-slate-400">{featuredPost.authorRole}</p>
                    </div>
                    <div className="ml-auto flex items-center gap-4 text-xs text-slate-400">
                      <span className="flex items-center gap-1"><ClockIcon className="h-3.5 w-3.5" />{featuredPost.readTime}</span>
                      <span className="flex items-center gap-1"><CalendarIcon className="h-3.5 w-3.5" />{featuredPost.date}</span>
                    </div>
                  </div>
                </div>
                {/* Decorative right panel */}
                <div className="md:w-1/2 rounded-xl overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center min-h-48 border border-primary/10">
                  <div className="text-center p-8">
                    <div className="text-5xl mb-3">📝</div>
                    <p className="text-sm font-bold gradient-text">{featuredPost.category}</p>
                    <p className="text-xs text-slate-500 mt-1">Latest Research</p>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          )}

          {/* Blog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {rest.map((post, i) => (
              <ScrollReveal key={post.slug} delay={i * 80} direction="up">
                <Link href={`/blog/${post.slug}`}
                  className="group flex flex-col p-6 rounded-2xl border border-slate-100 dark:border-white/6 bg-white dark:bg-navy-800 hover:border-primary/20 hover:shadow-brand-md hover:-translate-y-1 transition-all duration-300 h-full">
                  {/* Top bar */}
                  <div className={`h-0.5 w-full bg-gradient-to-r ${categoryColors[post.category] || "from-slate-400 to-slate-600"} rounded-full mb-5 scale-x-0 group-hover:scale-x-100 transition-transform duration-300`} />

                  <div className="flex items-center justify-between mb-4">
                    <span className="tag-badge text-[10px]">{post.category}</span>
                    <span className="flex items-center gap-1 text-xs text-slate-400">
                      <ClockIcon className="h-3.5 w-3.5" />{post.readTime}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary dark:group-hover:text-accent transition-colors leading-snug line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3 mb-5 flex-1">{post.excerpt}</p>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-white/5 mt-auto">
                    <div>
                      <p className="text-xs font-bold text-slate-800 dark:text-white">{post.author}</p>
                      <p className="text-[10px] text-slate-400">{post.date}</p>
                    </div>
                    <span className="flex items-center gap-1 text-xs font-bold text-primary dark:text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                      Read <ArrowRightIcon className="h-3 w-3" />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
