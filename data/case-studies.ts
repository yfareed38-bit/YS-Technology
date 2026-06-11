export type CaseStudy = {
  slug: string;
  title: string;
  problem: string;
  solution: string;
  technologies: string[];
  result: string;
  testimonial?: string;
  image: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'ecommerce-platform-growth',
    title: 'E‑Commerce Platform Boosts Revenue 300%',
    problem: 'Client needed a scalable marketplace to handle rapid growth and international payments.',
    solution: 'Built a micro‑services architecture on Next.js + NestJS, integrated Stripe, AWS auto‑scaling, and a custom admin panel.',
    technologies: ['Next.js', 'NestJS', 'AWS', 'Stripe', 'PostgreSQL'],
    result: '300% revenue increase, 50k+ active users within 6 months.',
    testimonial: '“The team delivered a robust platform faster than we imagined.” – CTO, RetailCo',
    image: '/case-studies/ecommerce.png',
  },
  {
    slug: 'healthcare-telemetry-dashboard',
    title: 'Real‑Time Healthcare Telemetry Dashboard',
    problem: 'Healthcare provider required live patient monitoring across multiple facilities.',
    solution: 'Developed a React Native app with WebSocket streaming, backed by a Node.js API and Azure IoT Hub.',
    technologies: ['React Native', 'Node.js', 'Azure', 'MongoDB'],
    result: 'Reduced emergency response time by 40% and improved patient outcomes.',
    testimonial: '“Our clinicians can now see critical data instantly.” – Dr. Lee, MedHealth',
    image: '/case-studies/telemetry.png',
  },
  // Add more case studies as needed
];
