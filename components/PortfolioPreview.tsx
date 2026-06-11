// components/PortfolioPreview.tsx
"use client";

import { portfolio } from "@/data/portfolio";
import Card from "./Card";
import { BriefcaseIcon } from "@heroicons/react/24/outline";

export default function PortfolioPreview() {
  // Show first 2 featured projects in preview
  const previewList = portfolio.slice(0, 2);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {previewList.map((proj) => (
        <Card
          key={proj.id}
          title={proj.title}
          description={`${proj.industry} • ${proj.description}`}
          href="/portfolio"
          icon={<BriefcaseIcon className="h-6 w-6" />}
        />
      ))}
    </div>
  );
}
