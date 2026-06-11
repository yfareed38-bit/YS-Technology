// data/services.ts
export interface Service {
  slug: string;
  title: string;
  category: "development" | "marketing" | "ai-tech" | "security-support";
  description: string;
  iconName: string;
  features: string[];
  inDepthDetails: string;
}

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web Design & Development",
    category: "development",
    description: "High-performance websites, corporate portals, and interactive web applications.",
    iconName: "GlobeAltIcon",
    features: [
      "Custom React & Next.js architectures",
      "Headless CMS integration (Sanity, Strapi)",
      "High-speed performance & SEO compliance",
      "Robust REST & GraphQL APIs integration"
    ],
    inDepthDetails: "Our web development department builds next-generation platforms engineered for speed, search engines, and conversion. From small-business websites to high-concurrency SaaS applications, we leverage modern server-side rendering, global edge caches, and secure RESTful backend architectures to guarantee a world-class customer experience."
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    category: "development",
    description: "Native and cross-platform mobile apps for iOS and Android built for high-performance.",
    iconName: "PhoneIcon",
    features: [
      "React Native & Flutter expertise",
      "Native Swift/Kotlin solutions",
      "Secure push notification systems",
      "Offline sync & real-time telemetry integrations"
    ],
    inDepthDetails: "We engineer pixel-perfect, secure mobile apps that deliver fluid, native-grade interfaces. By using industry-leading cross-platform engines like React Native or Flutter, we deliver apps quickly while preserving full access to phone telemetry, background processing, and device capabilities."
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Solutions",
    category: "development",
    description: "Enterprise CRM, ERP, and bespoke software systems designed around your workflow.",
    iconName: "CpuChipIcon",
    features: [
      "Microservices & cloud architecture",
      "Bespoke ERP & workflow automation",
      "Legacy system migration",
      "Secure banking-grade API integrations"
    ],
    inDepthDetails: "Stop forcing your business workflows into rigid software boxes. We design bespoke systems tailored to automate your repetitive processes, securely aggregate database tables, and provide managers with executive insights dashboards."
  },
  {
    slug: "seo-digital-marketing",
    title: "SEO & Digital Marketing",
    category: "marketing",
    description: "Search Engine Optimization, pay-per-click management, and strategic brand positioning.",
    iconName: "ChartBarIcon",
    features: [
      "International & local technical SEO audits",
      "High-conversion Google & Meta ads",
      "Comprehensive copy and content marketing",
      "Advanced attribution analytics tracking"
    ],
    inDepthDetails: "Traffic is useless without conversions. Our digital marketing team couples technical, on-page, and off-page SEO strategies with laser-targeted PPC advertising to position your brand directly in front of buyers."
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX & Customer Experience",
    category: "development",
    description: "Wireframes, high-fidelity prototypes, and design systems built to maximize user retention.",
    iconName: "PaintBrushIcon",
    features: [
      "User journey mapping & personas",
      "High-fidelity Figma prototypes",
      "Scalable corporate design systems",
      "Rigorous usability testing & review"
    ],
    inDepthDetails: "We transform abstract concepts into beautiful, intuitive layouts. By putting human psychology at the center of our user-interface designs, we reduce interface friction and drive user engagement."
  },
  {
    slug: "ai-ml-solutions",
    title: "Artificial Intelligence & ML",
    category: "ai-tech",
    description: "Custom Large Language Models, predictive forecasting, and cognitive automated pipelines.",
    iconName: "LightBulbIcon",
    features: [
      "Custom NLP and agent systems",
      "Computer vision & object detection",
      "Predictive analytics and data mining",
      "Automated workflow automation pipelines"
    ],
    inDepthDetails: "Harness the power of artificial intelligence to optimize operational parameters, automate complex document processing, or build custom customer-facing agents that speak your brand's voice."
  },
  {
    slug: "quality-assurance-testing",
    title: "QA & Software Testing",
    category: "security-support",
    description: "Automated regression testing, vulnerability testing, and performance stress verification.",
    iconName: "BeakerIcon",
    features: [
      "CI/CD integrated automated tests",
      "Load, stress & performance profiling",
      "Security penetration reviews",
      "User acceptance testing (UAT)"
    ],
    inDepthDetails: "Deliver pristine code with absolute confidence. Our QA experts configure exhaustive manual and automated testing suites to catch critical bugs before they reach your customers."
  },
  {
    slug: "cybersecurity-threat-detection",
    title: "Cybersecurity & Data Auditing",
    category: "security-support",
    description: "Enterprise threat scanning, incident response, and strict compliance setups.",
    iconName: "ShieldCheckIcon",
    features: [
      "ISO 27001 & GDPR compliance audits",
      "Real-time intrusion detection monitoring",
      "Secure multi-factor authentication",
      "Encrypted cloud database deployments"
    ],
    inDepthDetails: "Protect your proprietary databases, brand reputation, and user security. We audit system vulnerabilities and design ironclad access systems to prevent digital intrusions."
  },
  {
    slug: "internet-of-things",
    title: "Internet of Things (IoT) Solutions",
    category: "ai-tech",
    description: "Embedded smart-device systems, sensor telemetry hubs, and real-time operations dashboards.",
    iconName: "DeviceTabletIcon",
    features: [
      "Smart-hardware protocol integration",
      "Real-time sensor data streaming",
      "Embedded micro-controller software",
      "Edge-computing configuration"
    ],
    inDepthDetails: "Connect your physical sensors, machinery, or home appliances to secure, web-enabled dashboards. We write low-overhead firmware and scale high-concurrency event ingestion APIs."
  },
  {
    slug: "blockchain-development",
    title: "Blockchain & Smart Contracts",
    category: "ai-tech",
    description: "Decentralized applications, Solidity smart contracts, and Web3 asset management systems.",
    iconName: "LinkIcon",
    features: [
      "Solidity, Rust & Go Web3 development",
      "Audited secure smart contracts",
      "DeFi & asset tokenization systems",
      "Private enterprise Hyperledger ledgers"
    ],
    inDepthDetails: "Introduce cryptographic verification and decentralized ledger technology into your business. We build secure Web3 platforms, optimize gas usage, and audit blockchain transactions."
  },
  {
    slug: "disaster-recovery-backup",
    title: "Disaster Recovery & Recovery",
    category: "security-support",
    description: "Database rescue, emergency site restoration, and automated high-availability replication.",
    iconName: "CloudArrowDownIcon",
    features: [
      "Emergency database repair & restoration",
      "High-availability hot failover servers",
      "Automated off-site hourly database backups",
      "Malware cleanup & web firewall injection"
    ],
    inDepthDetails: "Ensure near-zero downtime. Our rapid-response technicians repair corrupted databases, restore server states after hardware failures, and clean malware-injected sites."
  },
  {
    slug: "it-staff-augmentation",
    title: "IT Staff Augmentation",
    category: "marketing",
    description: "Hire dedicated developers, SEO experts, and designers on a flexible contract basis.",
    iconName: "UserGroupIcon",
    features: [
      "Fully vetted senior engineers",
      "Flexible monthly contracts",
      "Seamless communication integrations",
      "Overlapping timezone coverage"
    ],
    inDepthDetails: "Scale your engineering throughput overnight. We supply certified developers, designers, and marketing experts who integrate directly into your Jira, Slack, and development pipelines."
  }
];
