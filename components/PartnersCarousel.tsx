// components/PartnersCarousel.tsx
"use client";

const partners = [
  "Microsoft", "AWS", "Google Cloud", "Stripe", "Shopify",
  "Salesforce", "HubSpot", "Twilio", "OpenAI", "Vercel",
  "MongoDB", "Firebase", "Docker", "Kubernetes", "Cloudflare",
  "Figma", "GitHub", "Jira", "Slack", "Notion",
];

export default function PartnersCarousel() {
  // Duplicate for infinite scroll illusion
  const items = [...partners, ...partners];

  return (
    <div className="overflow-hidden py-4 relative">
      {/* Left fade */}
      <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to right, #f5f7ff, transparent)" }}
      />
      {/* Right fade */}
      <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to left, #f5f7ff, transparent)" }}
      />
      <div className="dark:hidden">
        {/* Light mode fades */}
      </div>

      <div className="flex gap-8 animate-marquee w-max">
        {items.map((name, i) => (
          <div
            key={i}
            className="flex-shrink-0 px-6 py-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-800 text-sm font-bold text-slate-400 dark:text-slate-500 hover:text-primary dark:hover:text-accent hover:border-primary/30 transition-all duration-300 cursor-default select-none whitespace-nowrap"
          >
            {name}
          </div>
        ))}
      </div>
    </div>
  );
}
