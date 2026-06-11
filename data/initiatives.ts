// data/initiatives.ts
export interface Initiative {
  slug: string;
  title: string;
  description: string;
  impact: string;
  details: string;
}

export const initiatives: Initiative[] = [
  {
    slug: "women-in-tech",
    title: "Women in Technology Project",
    description: "Empowering female engineers through paid training programs, dedicated mentorships, and employment placement.",
    impact: "150+ Careers Launched",
    details: "We are committed to bridging the gender gap in IT. Our Women in Tech initiative provides scholarship-backed training in React, Next.js, and Cloud Computing, paired with direct corporate internships and placements."
  },
  {
    slug: "global-internship",
    title: "Global Internships Programme",
    description: "Remote and hybrid software engineering internships for graduates seeking real-world production experience.",
    impact: "800+ Interns Hosted Globally",
    details: "Our structured global internship offers remote mentorship under senior architects, weekly code reviews, and experience building real-world enterprise software systems that go directly to production."
  },
  {
    slug: "startup-support",
    title: "Startup Support Program",
    description: "Subsidized design, MVP development, and cloud credits for promising early-stage pre-seed startups.",
    impact: "18 Startups Funded & Built",
    details: "We help founders scale their dreams. Approved startups receive deep development discounts, dedicated UX prototyping workshops, and guidance preparing technical architecture documents for VC pitches."
  }
];
