// components/Card.tsx
"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRightIcon } from "@heroicons/react/20/solid";

interface CardProps {
  title: string;
  description: string;
  href?: string;
  icon?: ReactNode;
  className?: string;
  accentGradient?: string;
}

export default function Card({ title, description, href, icon, className = "", accentGradient }: CardProps) {
  const CardContent = (
    <div className={`interactive-card glass-panel rounded-3xl p-6 flex flex-col h-full justify-between transition-all duration-300 group ${className}`}>
      <div>
        {icon && (
          <div className={`mb-4 flex items-center justify-center w-12 h-12 rounded-2xl text-white bg-gradient-to-br ${accentGradient || "from-primary to-accent"} shadow-md`}>
            {icon}
          </div>
        )}
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 leading-snug group-hover:text-primary dark:group-hover:text-accent transition-colors">
          {title}
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{description}</p>
      </div>
      {href && (
        <div className="mt-6 flex items-center gap-1.5 text-sm font-extrabold text-primary dark:text-accent hover:opacity-80 transition group">
          <span>Explore Details</span>
          <ArrowUpRightIcon className="h-4 w-4 transform transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block h-full">
        {CardContent}
      </Link>
    );
  }

  return CardContent;
}
