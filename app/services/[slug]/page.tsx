// app/services/[slug]/page.tsx
import { notFound } from "next/navigation";
import Seo from "@/utils/seo";
import { services } from "@/data/services";
import Link from "next/link";
import { CheckIcon, ArrowLeftIcon } from "@heroicons/react/20/solid";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ServiceDetail({ params }: ServiceDetailPageProps) {
  const resolvedParams = await params;
  const service = services.find((s) => s.slug === resolvedParams.slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <Seo
        title={`${service.title} – YS Technology`}
        description={service.description}
      />
      <section className="py-20 relative overflow-hidden">
        {/* Glow background */}
        <div className="glow-blob bg-indigo-500 w-[500px] h-[500px] top-10 left-10" />

        <div className="container mx-auto px-4 max-w-4xl relative z-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-primary dark:hover:text-accent mb-8 transition"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            <span>Back to All Services</span>
          </Link>

          <div className="mb-12">
            <span className="rounded-full bg-primary-50 dark:bg-slate-900 border border-primary-100 dark:border-slate-800 text-xs font-bold text-primary dark:text-accent px-3.5 py-1 uppercase tracking-wider">
              {service.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mt-4 mb-6 leading-tight">
              {service.title}
            </h1>
            <p className="text-xl leading-relaxed text-slate-650 dark:text-slate-300">
              {service.description}
            </p>
          </div>

          {/* Key Deliverables Card */}
          <div className="glass-panel rounded-3xl p-8 mb-12 border border-slate-200/60 dark:border-slate-800">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mb-6">
              Key Deliverables & Capabilities
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {service.features.map((feat) => (
                <li key={feat} className="flex items-start gap-3">
                  <CheckIcon className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-600 dark:text-slate-300 font-semibold">
                    {feat}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* In-depth details */}
          <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-350 leading-relaxed mb-12">
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">
              Service Execution & Workflow
            </h3>
            <p>{service.inDepthDetails}</p>
          </div>

          {/* CTA Banner */}
          <div className="rounded-3xl border border-slate-200/60 dark:border-slate-800 glass-panel p-8 text-center bg-gradient-to-br from-primary-50/10 to-accent-50/10">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
              Interested in {service.title}?
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 max-w-md mx-auto">
              Get an instant cost estimation for custom configurations, or book a 30-minute expert discovery call.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto rounded-xl bg-gradient-to-r from-primary to-accent py-3 px-6 text-sm font-bold text-white shadow-md hover:opacity-90 transition"
              >
                Book Discovery Call
              </Link>
              <Link
                href="/pricing"
                className="w-full sm:w-auto rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 py-3 px-6 text-sm font-bold text-slate-800 dark:text-white shadow-sm hover:bg-slate-50 transition"
              >
                Estimate Project Budget
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// Generate static params for Next.js build optimization
export async function generateStaticParams() {
  return services.map((s) => ({
    slug: s.slug,
  }));
}
