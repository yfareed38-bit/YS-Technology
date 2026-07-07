// app/page.tsx
import Seo from "@/utils/seo";
import HeroSection from "@/components/HeroSection";
import HomeServicesSection from "@/components/HomeServicesSection";
import HomeProductsSection from "@/components/HomeProductsSection";
import PartnersCarousel from "@/components/PartnersCarousel";
import ScrollReveal from "@/components/ScrollReveal";
import AnimatedCounter from "@/components/AnimatedCounter";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/20/solid";
import {
  GlobeAltIcon,
  ShieldCheckIcon,
  CpuChipIcon,
  UserGroupIcon,
  RocketLaunchIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";

// ── Data ──────────────────────────────────────────────────

const stats = [
  { value: 550, suffix: "+", label: "Projects Delivered", sub: "Across 7 industries" },
  { value: 350, suffix: "+", label: "Global Clients", sub: "In 30+ countries" },
  { value: 50, suffix: "+", label: "Senior Engineers", sub: "Avg. 7 yrs exp." },
  { value: 40, suffix: "+", label: "Core Services", sub: "End-to-end coverage" },
];

const valueProps = [
  { title: "Agile Delivery Cycles", desc: "Daily standups, weekly sprints, and live demo releases — full transparency from kickoff to launch.", icon: <RocketLaunchIcon className="h-6 w-6" />, color: "from-blue-500 to-indigo-600" },
  { title: "Ironclad Security", desc: "ISO 27001 audits, encrypted APIs, and real-time vulnerability scanning on every codebase we ship.", icon: <ShieldCheckIcon className="h-6 w-6" />, color: "from-green-500 to-emerald-600" },
  { title: "Timezone Overlap", desc: "Our engineers align with your working hours, guaranteeing at least 4 hours of real-time collaboration daily.", icon: <ClockIcon className="h-6 w-6" />, color: "from-violet-500 to-purple-600" },
  { title: "Global Reach", desc: "Multi-language, multi-currency, and international SEO — we've built products used in 30+ countries.", icon: <GlobeAltIcon className="h-6 w-6" />, color: "from-orange-500 to-amber-500" },
  { title: "Dedicated Teams", desc: "Hire vetted senior engineers that integrate directly into your Jira, Slack, and GitHub workflows.", icon: <UserGroupIcon className="h-6 w-6" />, color: "from-cyan-500 to-teal-600" },
  { title: "AI-First Mindset", desc: "From custom LLMs to intelligent automation pipelines — we embed AI into the core of your product.", icon: <CpuChipIcon className="h-6 w-6" />, color: "from-rose-500 to-pink-600" },
];

const processSteps = [
  { step: "01", title: "Discovery Call", desc: "We analyse your goals, tech stack, and market position. Free 30-minute strategy session.", color: "#3b5af6" },
  { step: "02", title: "Architecture & Plan", desc: "Our senior engineers design the system architecture and deliver a detailed project roadmap.", color: "#0ea5e9" },
  { step: "03", title: "Agile Development", desc: "Iterative sprints with weekly demos, live staging environment, and daily progress updates.", color: "#8b5cf6" },
  { step: "04", title: "Launch & Scale", desc: "Production deployment, post-launch monitoring, and continuous optimization for growth.", color: "#f43f5e" },
];

const testimonials = [
  { quote: "YS Technology transformed our legacy ERP into a cloud-first platform in under 4 months. The team's technical depth was outstanding.", name: "Ahmed Al-Rashidi", role: "CTO, Gulf Logistics Group", country: "🇦🇪 UAE", color: "from-blue-500 to-indigo-600" },
  { quote: "Our organic traffic grew 340% in 6 months thanks to their international SEO strategy. Best investment we've made.", name: "Sarah Mitchell", role: "Head of Growth, TechRetail UK", country: "🇬🇧 UK", color: "from-violet-500 to-purple-600" },
  { quote: "The on-demand food delivery app they built handles 15,000+ daily orders flawlessly. Incredible engineering quality.", name: "Tariq Mehmood", role: "Founder, QuickEats Pakistan", country: "🇵🇰 Pakistan", color: "from-rose-500 to-pink-600" },
];

// ── Component ─────────────────────────────────────────────

export default function Home() {
  return (
    <>
      <Seo
        title="YS Technology – Premium Software Engineering & IT Service Agency"
        description="Premium software development, dedicated hiring, technical SEO, and custom AI systems built to scale globally. Trusted by 350+ brands in 30+ countries."
      />

      {/* ══ HERO ══ */}
      <HeroSection />

      {/* ══ PARTNERS STRIP ══ */}
      <section className="py-12 bg-white dark:bg-navy border-b border-slate-100 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <p className="text-center text-xs font-black uppercase tracking-widest text-slate-400 dark:text-slate-600 mb-8">
              Technologies & Platforms We Master
            </p>
          </ScrollReveal>
          <PartnersCarousel />
        </div>
      </section>

      {/* ══ STATS BAND ══ */}
      <section className="py-20 bg-white dark:bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-1 rounded-2xl overflow-hidden border border-slate-100 dark:border-white/5 shadow-xl shadow-slate-100/50 dark:shadow-black/30">
            {stats.map((st, i) => (
              <ScrollReveal key={st.label} delay={i * 100}>
                <div className="stat-card bg-white dark:bg-navy-800 py-10">
                  <div className="text-4xl md:text-5xl font-black gradient-text mb-2">
                    <AnimatedCounter target={st.value} suffix={st.suffix} />
                  </div>
                  <div className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-1">{st.label}</div>
                  <div className="text-xs text-slate-400 font-medium">{st.sub}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ SERVICES (full-bleed dark section) ══ */}
      <div className="bg-[#060c1a]">
        <HomeServicesSection />
      </div>

      {/* ══ PRODUCTS ══ */}
      <section className="py-20 bg-white dark:bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <HomeProductsSection />
        </div>
      </section>

      {/* ══ WHY CHOOSE US ══ */}
      <section className="py-20 bg-slate-50 dark:bg-[#060c1a]">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-14">
              <span className="tag-badge mb-4 inline-flex">
                <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block animate-pulse" />
                Why YS Technology
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mt-3">
                Built for Companies That{" "}
                <span className="gradient-text">Don't Settle</span>
              </h2>
              <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-lg mx-auto text-sm leading-relaxed">
                We combine engineering rigour with startup agility to deliver software that holds up under real-world pressure.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {valueProps.map((vp, i) => (
              <ScrollReveal key={vp.title} delay={i * 80} direction="up">
                <div className="service-card group h-full">
                  <div className="service-card-accent" />
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${vp.color} text-white shadow-md mb-5`}>
                    {vp.icon}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">{vp.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{vp.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ HOW WE WORK (dark full-bleed) ══ */}
      <section className="py-20 relative overflow-hidden"
        style={{ background: "linear-gradient(145deg, #04080f 0%, #060c1a 50%, #081122 100%)" }}>
        {/* Glow meshes */}
        <div className="absolute top-0 left-0 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, hsl(230,75%,55%), transparent 70%)", filter: "blur(90px)", opacity: 0.12 }} />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, hsl(195,90%,50%), transparent 70%)", filter: "blur(80px)", opacity: 0.1 }} />
        <div className="absolute inset-0 bg-dot-grid opacity-25 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-14">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-xs font-black uppercase tracking-widest text-slate-300 mb-4">
                Our Process
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-white">
                How We Deliver <span className="gradient-text">Excellence</span>
              </h2>
              <p className="text-slate-400 mt-4 max-w-md mx-auto text-sm">
                A structured, transparent 4-step process from first call to live product.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, i) => (
              <ScrollReveal key={step.step} delay={i * 120} direction="up">
                <div className="glass-dark rounded-2xl p-7 h-full border border-white/6 hover:border-white/15 transition-all duration-300 group relative">
                  {/* Connector line on desktop */}
                  {i < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-10 left-[calc(100%+1.5px)] w-6 h-px bg-gradient-to-r from-white/20 to-transparent z-10" />
                  )}
                  <div
                    className="inline-flex items-center justify-center w-14 h-14 rounded-2xl text-white font-black text-lg shadow-lg mb-5 transition-transform group-hover:scale-110"
                    style={{ background: `linear-gradient(135deg, ${step.color}, ${step.color}88)` }}
                  >
                    {step.step}
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={500}>
            <div className="text-center mt-12">
              <Link href="/contact" className="btn-primary inline-flex text-sm">
                Book Free Discovery Call
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ══ TESTIMONIALS ══ */}
      <section className="py-20 bg-white dark:bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-14">
              <span className="tag-badge mb-4 inline-flex" style={{ background: "rgba(251,191,36,0.1)", color: "#d97706", borderColor: "rgba(251,191,36,0.3)" }}>
                ⭐ Client Stories
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mt-3">
                Trusted by Leaders <span className="gradient-text">Worldwide</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 100}>
                <div className="testimonial-card group h-full">
                  {/* Stars */}
                  <div className="flex gap-0.5 mb-5">
                    {[1,2,3,4,5].map(s => (
                      <svg key={s} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6 italic">
                    "{t.quote}"
                  </p>
                  <div className="flex items-center gap-3 mt-auto">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-black text-sm shrink-0`}>
                      {t.name.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{t.name}</p>
                      <p className="text-xs text-slate-400">{t.role}</p>
                    </div>
                    <span className="text-xl">{t.country.split(" ")[0]}</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={300}>
            <div className="text-center mt-10">
              <Link href="/testimonials" className="btn-outline inline-flex text-sm">
                Read All Reviews
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ══ HIRE SPECIALISTS (dark) ══ */}
      <section className="py-20 bg-slate-50 dark:bg-[#060c1a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Left card */}
            <ScrollReveal direction="left">
              <div className="relative rounded-2xl p-10 md:p-12 overflow-hidden"
                style={{ background: "linear-gradient(145deg, #060c1a 0%, #0f1a35 100%)" }}>
                <div className="absolute top-0 left-0 w-72 h-72 rounded-full pointer-events-none"
                  style={{ background: "radial-gradient(circle, hsl(230,75%,55%), transparent 70%)", filter: "blur(70px)", opacity: 0.15 }} />
                <div className="relative z-10">
                  <span className="tag-badge mb-5 inline-flex">On-Demand Talent</span>
                  <h2 className="text-3xl md:text-4xl font-black text-white mb-4 leading-tight">
                    Hire Dedicated<br />IT Specialists
                  </h2>
                  <p className="text-sm text-slate-400 leading-relaxed mb-8">
                    Scale your engineering team overnight. Senior developers, SEO consultants, and designers — vetted, onboarded, and ready within 48 hours.
                  </p>
                  <div className="flex flex-wrap gap-2.5 mb-8">
                    {["React.js", "Node.js", ".NET", "Flutter", "Python", "Angular"].map((tech) => (
                      <span key={tech} className="text-xs font-semibold px-3 py-1.5 rounded-lg text-accent border border-accent/20 bg-accent/8">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link href="/services/it-staff-augmentation" className="btn-primary inline-flex text-sm">
                    Browse Hire Services
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            {/* Right: Expert cards */}
            <ScrollReveal direction="right">
              <div className="space-y-4">
                {[
                  { role: "Senior Full-Stack Engineer", skills: ["React", "Node.js", "PostgreSQL", "AWS"], exp: "8+ yrs", rate: "From $35/hr", color: "from-blue-500 to-indigo-600", available: true },
                  { role: "International SEO Consultant", skills: ["Technical SEO", "hreflang", "Core Web Vitals", "GA4"], exp: "6+ yrs", rate: "From $28/hr", color: "from-orange-500 to-amber-500", available: true },
                  { role: "AI / ML Engineer", skills: ["Python", "LangChain", "OpenAI", "PyTorch"], exp: "5+ yrs", rate: "From $42/hr", color: "from-violet-500 to-purple-600", available: false },
                ].map((expert, i) => (
                  <div key={expert.role}
                    className="group flex items-start gap-5 rounded-2xl border border-slate-200 dark:border-white/6 bg-white dark:bg-navy-800 p-5 hover:border-primary/25 hover:shadow-brand-md transition-all duration-300">
                    <div className={`shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${expert.color} flex items-center justify-center shadow-md`}>
                      <UserGroupIcon className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1.5">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">{expert.role}</h3>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ml-2 ${expert.available ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"}`}>
                          {expert.available ? "● Available" : "● In Demand"}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {expert.skills.map(s => (
                          <span key={s} className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400">{s}</span>
                        ))}
                      </div>
                      <div className="flex items-center gap-4 text-xs">
                        <span className="text-slate-400">{expert.exp} experience</span>
                        <span className="font-bold gradient-text">{expert.rate}</span>
                      </div>
                    </div>
                  </div>
                ))}
                <Link href="/services" className="inline-flex items-center gap-1.5 text-sm font-bold text-primary dark:text-accent hover:underline mt-2">
                  View all hiring services <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ══ CTA BANNER (full-bleed gradient) ══ */}
      <section className="py-24 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, hsl(230,75%,45%) 0%, hsl(210,80%,50%) 40%, hsl(195,90%,40%) 100%)" }}>
        {/* Dot grid */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        {/* Glow orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(255,255,255,0.2), transparent 70%)" }} />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal>
            <p className="text-xs font-black uppercase tracking-widest text-white/60 mb-4">Ready to build?</p>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
              Let's Build Something<br />Extraordinary Together
            </h2>
            <p className="text-white/75 text-base md:text-lg max-w-xl mx-auto mb-10 font-light">
              Get a free technical audit, project estimate, and 30-minute strategy call with our engineering lead.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact"
                className="rounded-full bg-white text-primary font-bold px-8 py-4 text-sm shadow-2xl hover:shadow-white/20 hover:scale-105 active:scale-95 transition-all duration-300">
                Get Free Audit — It's Free
              </Link>
              <Link href="/pricing"
                className="rounded-full border-2 border-white/30 text-white font-bold px-8 py-4 text-sm hover:bg-white/10 hover:scale-105 transition-all duration-300">
                Estimate Project Cost
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
