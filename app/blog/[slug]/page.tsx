// app/blog/[slug]/page.tsx
import Seo from "@/utils/seo";
import { blogPosts } from "@/data/blog";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarIcon, ClockIcon, ArrowLeftIcon } from "@heroicons/react/24/outline";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const resolvedParams = await params;
  const post = blogPosts.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <Seo
        title={`${post.title} – YS Technology Insights`}
        description={post.excerpt}
      />
      <article className="py-20 relative overflow-hidden">
        {/* Glow blobs */}
        <div className="glow-blob bg-indigo-500 w-[500px] h-[500px] top-10 right-10" />

        <div className="container mx-auto px-4 max-w-3xl relative z-10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-primary dark:hover:text-accent mb-8 transition"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            <span>Back to Insights</span>
          </Link>

          <div className="mb-8">
            <span className="rounded-full bg-primary-50 dark:bg-slate-900 border border-primary-100 dark:border-slate-800 text-xs font-bold text-primary dark:text-accent px-3.5 py-1">
              {post.category}
            </span>
            <h1 className="text-3xl md:text-5xl font-black text-slate-800 dark:text-white mt-4 mb-6 leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center justify-between gap-4 border-y border-slate-200/60 dark:border-slate-800 py-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-500">
                  {post.author[0]}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white">{post.author}</h4>
                  <p className="text-xs text-slate-400">{post.authorRole}</p>
                </div>
              </div>
              <div className="flex gap-4 text-xs text-slate-400 font-bold">
                <div className="flex items-center gap-1">
                  <CalendarIcon className="h-4 w-4" />
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center gap-1">
                  <ClockIcon className="h-4 w-4" />
                  <span>{post.readTime}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Post Content */}
          <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 leading-relaxed space-y-6">
            {post.content.split("\n\n").map((para, idx) => {
              if (para.startsWith("###")) {
                return (
                  <h3 key={idx} className="text-2xl font-bold text-slate-800 dark:text-white mt-8 mb-4">
                    {para.replace("###", "").trim()}
                  </h3>
                );
              }
              if (para.startsWith("1.") || para.startsWith("2.") || para.startsWith("3.") || para.startsWith("4.")) {
                return (
                  <p key={idx} className="font-bold text-slate-800 dark:text-white pl-2">
                    {para}
                  </p>
                );
              }
              if (para.includes("```")) {
                const code = para.replace(/```[a-z]*/g, "").trim();
                return (
                  <pre key={idx} className="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto font-mono text-xs my-4 border border-slate-800">
                    <code>{code}</code>
                  </pre>
                );
              }
              return <p key={idx}>{para}</p>;
            })}
          </div>
        </div>
      </article>
    </>
  );
}

// Generate static params for Next.js build optimization
export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}
