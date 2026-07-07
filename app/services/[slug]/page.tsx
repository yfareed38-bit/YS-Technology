// app/services/[slug]/page.tsx
import { notFound } from "next/navigation";
import Seo from "@/utils/seo";
import { services } from "@/data/services";
import Link from "next/link";
import {
  CheckIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
} from "@heroicons/react/20/solid";
import {
  CodeBracketIcon,
  ArrowPathIcon,
  StarIcon,
} from "@heroicons/react/24/outline";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ServiceDetail({ params }: ServiceDetailPageProps) {
  const resolvedParams = await params;
  const service = services.find((s) => s.slug === resolvedParams.slug);

  if (!service) {
    notFound();
  }

  const relatedServices = services
    .filter((s) => s.category === service.category && s.slug !== service.slug)
    .slice(0, 3);

  const categoryLabel: Record<string, string> = {
    development: "Development",
    "ai-tech": "AI & Emerging Tech",
    marketing: "SEO & Marketing",
    "security-support": "Security & Cloud",
    "on-demand": "On-Demand Apps",
    "hire-developers": "Hire Developers",
    ecommerce: "eCommerce",
  };

  const categoryGradient: Record<string, string> = {
    development: "from-blue-500 to-indigo-600",
    "ai-tech": "from-purple-500 to-violet-600",
    marketing: "from-orange-500 to-amber-500",
    "security-support": "from-green-500 to-emerald-600",
    "on-demand": "from-rose-500 to-pink-600",
    "hire-developers": "from-cyan-500 to-teal-600",
    ecommerce: "from-yellow-500 to-orange-500",
  };

  const gradientClass = categoryGradient[service.category] || "from-primary to-accent";
  const isHirePage = service.category === "hire-developers";

  return (
    <>
      <Seo
        title={`${service.title} – YS Technology`}
        description={service.description}
      />

      {/* ── Page Banner ── */}
      <section className={`relative overflow-hidden bg-gradient-to-br ${gradientClass} py-24`}>
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute inset-0 bg-dot-grid opacity-10" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <Link href="/services"
            className="inline-flex items-center gap-2 text-sm font-bold text-white/80 hover:text-white mb-8 transition group">
            <ArrowLeftIcon className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Back to All Services
          </Link>

          <div className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white text-xs font-bold px-3.5 py-1.5 uppercase tracking-wider mb-5">
            {categoryLabel[service.category] || service.category}
          </div>

          <h1 className="text-4xl md:text-5xl font-black text-white mt-3 mb-6 leading-tight max-w-3xl">
            {service.title}
          </h1>
          <p className="text-xl leading-relaxed text-white/85 max-w-2xl mb-8">
            {service.description}
          </p>

          <div className="flex flex-wrap gap-4">
            <Link href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-white text-slate-900 py-3 px-6 text-sm font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200">
              Get Started Today <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link href="/pricing"
              className="inline-flex items-center gap-2 rounded-xl bg-white/15 backdrop-blur border border-white/30 text-white py-3 px-6 text-sm font-bold hover:bg-white/25 transition-all duration-200">
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* ── Main Content ── */}
      <section className="py-16 bg-white dark:bg-navy">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Left: Main Columns */}
            <div className="lg:col-span-2 space-y-6">

              {/* Key Deliverables */}
              <div className="service-card">
                <div className="service-card-accent" />
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                  <span className={`w-6 h-6 rounded-full bg-gradient-to-br ${gradientClass} flex items-center justify-center shrink-0`}>
                    <CheckIcon className="h-3.5 w-3.5 text-white" />
                  </span>
                  Key Deliverables & Capabilities
                </h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3">
                      <span className={`mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br ${gradientClass} flex items-center justify-center`}>
                        <CheckIcon className="h-3 w-3 text-white" />
                      </span>
                      <span className="text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* In-depth Details */}
              <div className="service-card">
                <div className="service-card-accent" />
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                  <ArrowPathIcon className="h-5 w-5 text-slate-400" />
                  {isHirePage ? "Why Hire From YS Technology?" : "Service Execution & Workflow"}
                </h2>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">{service.inDepthDetails}</p>
              </div>

              {/* Process Steps */}
              {isHirePage && service.processSteps && (
                <div className="service-card">
                  <div className="service-card-accent" />
                  <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2">
                    <ArrowRightIcon className="h-5 w-5 text-cyan-500" />
                    Our Simple Hiring Process
                  </h2>
                  <div className="flex flex-col gap-4">
                    {service.processSteps.map((step, idx) => (
                      <div key={idx} className="flex items-center gap-4">
                        <div className={`flex-shrink-0 w-9 h-9 rounded-full bg-gradient-to-br ${gradientClass} flex items-center justify-center text-white text-sm font-black shadow-md`}>
                          {idx + 1}
                        </div>
                        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA Banner */}
              <div className={`rounded-2xl bg-gradient-to-br ${gradientClass} p-8 text-center shadow-xl`}>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {isHirePage
                    ? `Ready to Hire ${service.title.replace("Hire ", "")}?`
                    : `Interested in ${service.title}?`}
                </h3>
                <p className="text-sm text-white/80 mb-6 max-w-md mx-auto">
                  {isHirePage
                    ? "Share your requirements and get matched with pre-vetted developers within 48 hours."
                    : "Get an instant cost estimation or book a 30-minute expert discovery call."}
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link href="/contact"
                    className="w-full sm:w-auto rounded-xl bg-white text-slate-900 py-3 px-6 text-sm font-bold shadow-md hover:shadow-lg hover:scale-105 transition-all">
                    {isHirePage ? "Get Matched Now" : "Book Discovery Call"}
                  </Link>
                  <Link href="/pricing"
                    className="w-full sm:w-auto rounded-xl bg-white/15 border border-white/30 backdrop-blur py-3 px-6 text-sm font-bold text-white hover:bg-white/25 transition">
                    Estimate Budget
                  </Link>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">

              {/* Tech Stack */}
              {service.techStack && service.techStack.length > 0 && (
                <div className="service-card">
                  <div className="service-card-accent" />
                  <h3 className="text-base font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                    <CodeBracketIcon className="h-4 w-4 text-slate-400" />
                    Tech Stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {service.techStack.map((tech) => (
                      <span key={tech}
                        className={`inline-block rounded-full text-xs font-bold px-3 py-1 bg-gradient-to-r ${gradientClass} text-white shadow-sm`}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Why Choose Us */}
              <div className="service-card">
                <div className="service-card-accent" />
                <h3 className="text-base font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                  <StarIcon className="h-4 w-4 text-amber-400" />
                  Why Choose Us
                </h3>
                <ul className="space-y-3">
                  {[
                    "12+ Years of Industry Experience",
                    "100+ Successful Projects Delivered",
                    "24/7 Dedicated Support Team",
                    "Agile & Transparent Delivery",
                    "Flexible Engagement Models",
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                      <CheckIcon className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick Contact */}
              <div className={`rounded-2xl p-6 bg-gradient-to-br ${gradientClass} text-white`}>
                <h3 className="text-base font-bold mb-2">Need a Quick Quote?</h3>
                <p className="text-sm text-white/80 mb-4">Get a detailed proposal in 24 hours — no strings attached.</p>
                <Link href="/contact"
                  className="block text-center rounded-xl bg-white text-slate-900 py-2.5 px-4 text-sm font-bold hover:scale-105 transition-all shadow-md">
                  Get Free Proposal →
                </Link>
              </div>

              {/* Related Services */}
              {relatedServices.length > 0 && (
                <div className="service-card">
                  <div className="service-card-accent" />
                  <h3 className="text-base font-bold text-slate-800 dark:text-white mb-4">Related Services</h3>
                  <ul className="space-y-3">
                    {relatedServices.map((related) => (
                      <li key={related.slug}>
                        <Link href={`/services/${related.slug}`}
                          className="flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-accent transition group">
                          <ArrowRightIcon className="h-3.5 w-3.5 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
                          {related.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link href="/services" className="mt-4 block text-xs font-bold text-primary dark:text-accent hover:underline">
                    View all services →
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
