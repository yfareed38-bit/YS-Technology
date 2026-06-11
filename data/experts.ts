// data/experts.ts
export interface Expert {
  slug: string;
  title: string;
  shortDescription: string;
  skills: string[];
  hourlyRate: string;
  experience: string;
  availability: string;
}

export const experts: Expert[] = [
  {
    slug: "seo-consultant",
    title: "International SEO Consultant",
    shortDescription: "Rank in global markets. Expert in technical SEO, site migration, and semantic content strategy.",
    skills: ["Technical SEO", "Ahrefs & Semrush", "Content Strategy", "Site Migrations", "Schema Markup"],
    hourlyRate: "$45 - $60/hr",
    experience: "8+ Years",
    availability: "Immediate"
  },
  {
    slug: "local-seo-expert",
    title: "Local SEO Specialist",
    shortDescription: "Dominate local map packs and regional searches. Expert in GMB, citations, and local link profiles.",
    skills: ["Google Business Profile", "Citation Building", "Review Strategies", "Local Schema", "Geo-targeted PPC"],
    hourlyRate: "$30 - $45/hr",
    experience: "5+ Years",
    availability: "Immediate"
  },
  {
    slug: "asp-net-developer",
    title: "Dedicated .NET Developer",
    shortDescription: "Build enterprise-grade REST APIs and cloud applications on ASP.NET Core and Azure.",
    skills: ["ASP.NET Core", "C# / EF Core", "Microsoft Azure", "SQL Server", "Microservices"],
    hourlyRate: "$40 - $55/hr",
    experience: "6+ Years",
    availability: "Within 1 week"
  },
  {
    slug: "full-stack-developer",
    title: "Dedicated Next.js & React Engineer",
    shortDescription: "Pixel-perfect web interfaces and high-performance serverless React codebases.",
    skills: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    hourlyRate: "$35 - $50/hr",
    experience: "4+ Years",
    availability: "Immediate"
  }
];
