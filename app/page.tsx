// app/page.tsx
import Seo from "@/utils/seo";
import HeroSection from "@/components/HeroSection";
import ServicesPreview from "@/components/ServicesPreview";
import Card from "@/components/Card";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/20/solid";
import {
  GlobeAltIcon,
  ShieldCheckIcon,
  CpuChipIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";

export default function Home() {
  const stats = [
    { value: "550+", label: "Projects Delivered" },
    { value: "350+", label: "Global Clients" },
    { value: "50+", label: "Senior Engineers" },
    { value: "12", label: "Core Services" },
  ];

  const valueProps = [
    {
      title: "Agile Development Cycles",
      desc: "Daily updates, structured stand-ups, and weekly product releases to keep progress fully transparent.",
      icon: <CpuChipIcon className="h-6 w-6" />,
    },
    {
      title: "Ironclad Code Security",
      desc: "Regular database vulnerability scanning, ISO 27001 auditing, and secure encrypted APIs.",
      icon: <ShieldCheckIcon className="h-6 w-6" />,
    },
    {
      title: "Timezone Synchronization",
      desc: "Our engineers match your operational schedule, guaranteeing at least 4 hours of real-time overlap daily.",
      icon: <GlobeAltIcon className="h-6 w-6" />,
    },
  ];

  const expertsHighlights = [
    {
      role: "International SEO Expert",
      desc: "Technical site crawl auditing, international hreflang schemas, and global site architecture strategies.",
    },
    {
      role: "Senior .NET Developer",
      desc: "Scalable backend transactional logic built with clean EF Core and robust Microsoft Azure setup.",
    },
  ];

  const CSRHighlights = [
    {
      title: "Women in Technology Project",
      impact: "150+ female engineers trained and hired in active production software environments.",
    },
    {
      title: "Global Internships Program",
      impact: "Structured remote mentoring on live production apps under senior IT architects.",
    },
  ];

  return (
    <>
      <Seo
        title="YS Technology – Premium Software Engineering & SEO Agency"
        description="Premium software development, dedicated hiring, technical SEO consultancy, and custom AI systems built to scale globally."
      />
      <HeroSection />

      {/* Milestones Stats Section */}
      <section className="py-12 mb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((st) => (
            <div key={st.label} className="glass-panel rounded-2xl p-6 border border-slate-200/50 dark:border-slate-800/50">
              <div className="text-3xl md:text-4xl font-extrabold text-primary dark:text-white mb-2">
                {st.value}
              </div>
              <div className="text-xs md:text-sm text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">
                {st.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Highlight Section */}
      <section className="py-12 mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-primary dark:text-accent">
              Explore Our Capabilities
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mt-2">
              Our Core Services
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1 text-sm font-extrabold text-primary dark:text-accent hover:underline mt-4 md:mt-0"
          >
            <span>See All 12 Services</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
        <ServicesPreview />
      </section>

      {/* Why Choose Us Section */}
      <section className="py-12 mb-16">
        <div className="text-center mb-12">
          <span className="text-xs font-black uppercase tracking-wider text-primary dark:text-accent">
            Engineered For Scale
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mt-2">
            Why Companies Choose Us
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {valueProps.map((vp) => (
            <Card
              key={vp.title}
              title={vp.title}
              description={vp.desc}
              icon={vp.icon}
            />
          ))}
        </div>
      </section>

      {/* Staff Augmentation Highlight */}
      <section className="py-12 mb-16 bg-slate-950 text-white rounded-3xl p-8 md:p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_10%,rgba(99,102,241,0.15),transparent_40%)]" />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-indigo-400">
              On-Demand Talents
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-2 mb-6">
              Hire Dedicated IT Specialists
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed mb-8">
              Quickly scale your engineering or marketing velocity. We supply senior software engineers, local & international SEO consultants, and UI/UX designers who integrate directly into your workflow pipelines.
            </p>
            <Link
              href="/services/it-staff-augmentation"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent py-3 px-6 text-sm font-bold text-white shadow-lg transition hover:scale-105 active:scale-95"
            >
              <span>Explore Augmentation Desk</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="space-y-4">
            {expertsHighlights.map((exp) => (
              <div
                key={exp.role}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md"
              >
                <div className="flex items-center gap-3 mb-2">
                  <UserGroupIcon className="h-5 w-5 text-indigo-400 shrink-0" />
                  <h3 className="text-lg font-bold">{exp.role}</h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{exp.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Initiatives Desk */}
      <section className="py-12 mb-16">
        <div className="text-center mb-12">
          <span className="text-xs font-black uppercase tracking-wider text-primary dark:text-accent">
            Social Initiatives
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mt-2">
            CSR & Global Initiatives
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CSRHighlights.map((csr) => (
            <div
              key={csr.title}
              className="glass-panel rounded-3xl p-8 border border-slate-200/60 dark:border-slate-800"
            >
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                {csr.title}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">
                {csr.impact}
              </p>
              <Link
                href="/about"
                className="text-xs font-bold text-primary dark:text-accent hover:underline"
              >
                Learn More →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive CTA Banner */}
      <section className="py-16 text-center rounded-3xl border border-slate-200/60 dark:border-slate-800 glass-panel bg-gradient-to-br from-primary-50/20 to-accent-50/20 dark:from-slate-900/40 dark:to-slate-900/40 mb-8">
        <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-4">
          Ready to Build Your Project?
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto mb-8 leading-relaxed">
          Estimate custom project budgets instantly with our calculator or get in touch with our engineering lead.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact"
            className="w-full sm:w-auto rounded-full bg-gradient-to-r from-primary to-accent hover:scale-105 active:scale-95 px-8 py-3.5 text-sm font-bold text-white shadow-lg"
          >
            Get Free Audit
          </Link>
          <Link
            href="/pricing"
            className="w-full sm:w-auto rounded-full bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-800 px-8 py-3.5 text-sm font-bold shadow-sm"
          >
            Project Cost Estimator
          </Link>
        </div>
      </section>
    </>
  );
}
