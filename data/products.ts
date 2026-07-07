// data/products.ts
export interface Product {
  slug: string;
  title: string;
  tagline: string;
  category: "erp" | "ecommerce" | "crm" | "hrms" | "pos" | "saas" | "mobile";
  description: string;
  iconName: string;
  features: string[];
  techStack: string[];
  badge?: string; // e.g. "New", "Popular", "Enterprise"
}

export const products: Product[] = [
  // ─── ERP & BUSINESS MANAGEMENT ───────────────────────────────────
  {
    slug: "ys-erp",
    title: "YS ERP Suite",
    tagline: "All-in-one enterprise resource planning for growing businesses",
    category: "erp",
    description:
      "A fully integrated ERP system covering finance, procurement, inventory, HR, and project management in a single cloud platform.",
    iconName: "BuildingOffice2Icon",
    features: [
      "Financial management & real-time reporting",
      "Inventory control & warehouse management",
      "Purchase order & vendor management",
      "Project tracking & resource allocation",
      "Multi-currency & multi-branch support",
      "Role-based access control & audit logs",
    ],
    techStack: [".NET", "React", "PostgreSQL", "Redis", "Azure"],
    badge: "Enterprise",
  },
  {
    slug: "ys-accounting",
    title: "YS Accounting Pro",
    tagline: "Cloud accounting built for SMEs and startups",
    category: "erp",
    description:
      "Simple yet powerful cloud accounting software with invoicing, expense tracking, tax management, and financial dashboards.",
    iconName: "CalculatorIcon",
    features: [
      "Automated invoicing & billing",
      "Expense tracking & receipt scanning",
      "Bank reconciliation & syncing",
      "GST/VAT tax compliance reports",
      "Profit & loss, balance sheet reports",
      "Multi-user collaboration",
    ],
    techStack: ["Next.js", "Node.js", "PostgreSQL", "Stripe"],
    badge: "Popular",
  },

  // ─── ECOMMERCE PRODUCTS ───────────────────────────────────────────
  {
    slug: "ys-store",
    title: "YS Store Builder",
    tagline: "Launch your online store in minutes",
    category: "ecommerce",
    description:
      "A drag-and-drop eCommerce platform with beautiful themes, payment gateway integrations, and powerful product catalog management.",
    iconName: "ShoppingBagIcon",
    features: [
      "Drag-and-drop store builder",
      "300+ premium themes & templates",
      "Multi-currency & multi-language support",
      "Integrated payment gateways (Stripe, PayPal)",
      "SEO-optimized product pages",
      "Order, shipping & returns management",
    ],
    techStack: ["Next.js", "Node.js", "Shopify API", "Stripe", "PostgreSQL"],
    badge: "Popular",
  },
  {
    slug: "ys-marketplace",
    title: "YS Multi-Vendor Marketplace",
    tagline: "Build your own Amazon or Daraz",
    category: "ecommerce",
    description:
      "A full-featured multi-vendor marketplace platform enabling you to onboard sellers, manage commissions, and run a thriving online marketplace.",
    iconName: "ShoppingCartIcon",
    features: [
      "Vendor onboarding & management portal",
      "Commission & payout management",
      "Product listing & approval workflows",
      "Customer review & rating system",
      "Dispute resolution management",
      "Advanced analytics & sales insights",
    ],
    techStack: ["React", "Node.js", "PostgreSQL", "Redis", "Stripe Connect"],
  },

  // ─── CRM PRODUCTS ─────────────────────────────────────────────────
  {
    slug: "ys-crm",
    title: "YS CRM",
    tagline: "Manage leads, close deals, delight customers",
    category: "crm",
    description:
      "A smart CRM system that helps sales teams manage pipelines, track customer interactions, automate follow-ups, and close deals faster.",
    iconName: "UserGroupIcon",
    features: [
      "Visual sales pipeline management",
      "Lead capture & automated nurturing",
      "Email, call & SMS activity tracking",
      "Custom fields & sales workflows",
      "Revenue forecasting & KPI dashboards",
      "Integration with email & calendar tools",
    ],
    techStack: ["Next.js", "Node.js", "PostgreSQL", "Twilio", "SendGrid"],
    badge: "New",
  },

  // ─── HRMS PRODUCTS ───────────────────────────────────────────────
  {
    slug: "ys-hrms",
    title: "YS HRMS",
    tagline: "Hire, manage, and retain top talent effortlessly",
    category: "hrms",
    description:
      "A modern Human Resource Management System covering recruitment, onboarding, attendance, payroll, and performance management.",
    iconName: "IdentificationIcon",
    features: [
      "Recruitment & applicant tracking (ATS)",
      "Employee onboarding workflows",
      "Attendance, leave & shift management",
      "Payroll processing & payslip generation",
      "Performance reviews & goal setting",
      "HR analytics & workforce reports",
    ],
    techStack: [".NET", "React", "PostgreSQL", "Azure", "Twilio"],
    badge: "Enterprise",
  },

  // ─── POS PRODUCTS ─────────────────────────────────────────────────
  {
    slug: "ys-pos",
    title: "YS Point of Sale",
    tagline: "Smart POS for retail, restaurants & franchises",
    category: "pos",
    description:
      "A cloud-based POS system designed for retail and F&B businesses with offline support, inventory sync, and real-time sales reporting.",
    iconName: "DeviceTabletIcon",
    features: [
      "Fast billing & receipt generation",
      "Real-time inventory sync across outlets",
      "Table & order management (F&B)",
      "Customer loyalty & discount programs",
      "Offline mode with cloud sync",
      "Daily & monthly sales reports",
    ],
    techStack: ["React Native", "Node.js", "SQLite", "PostgreSQL", "Stripe"],
    badge: "Popular",
  },

  // ─── SAAS / PLATFORM PRODUCTS ────────────────────────────────────
  {
    slug: "ys-lms",
    title: "YS Learning Management System",
    tagline: "Deliver world-class online learning experiences",
    category: "saas",
    description:
      "A feature-rich LMS platform for schools, colleges, and corporate training with course creation, live sessions, and progress analytics.",
    iconName: "AcademicCapIcon",
    features: [
      "Course builder with video, quiz & assignments",
      "Live virtual classroom integration",
      "Student progress tracking & certificates",
      "Discussion forums & peer learning",
      "Mobile-first learner experience",
      "White-label branding options",
    ],
    techStack: ["Next.js", "Node.js", "PostgreSQL", "WebRTC", "AWS S3"],
  },
  {
    slug: "ys-booking",
    title: "YS Appointment Booking System",
    tagline: "Zero no-shows, full calendars",
    category: "saas",
    description:
      "An intelligent appointment scheduling platform for clinics, salons, law firms, and service businesses with automated reminders.",
    iconName: "CalendarDaysIcon",
    features: [
      "Online booking widget for any website",
      "Multi-staff & multi-location support",
      "Automated SMS & email reminders",
      "Payment collection at booking",
      "Google Calendar & Outlook sync",
      "No-show reduction analytics",
    ],
    techStack: ["Next.js", "Node.js", "Stripe", "Twilio", "PostgreSQL"],
    badge: "New",
  },
  {
    slug: "ys-survey",
    title: "YS Survey & Feedback Tool",
    tagline: "Capture insights that drive smarter decisions",
    category: "saas",
    description:
      "A powerful survey and feedback platform with conditional logic, NPS scoring, real-time analytics, and CRM integrations.",
    iconName: "ClipboardDocumentCheckIcon",
    features: [
      "Drag-and-drop survey builder",
      "Conditional logic & branching",
      "NPS, CSAT & CES survey templates",
      "Real-time response analytics",
      "Anonymous & authenticated survey modes",
      "Webhook & Zapier integrations",
    ],
    techStack: ["React", "Node.js", "PostgreSQL", "Chart.js"],
  },

  // ─── MOBILE APP PRODUCTS ─────────────────────────────────────────
  {
    slug: "ys-fleet",
    title: "YS Fleet Management App",
    tagline: "Track, manage & optimize your vehicle fleet",
    category: "mobile",
    description:
      "A GPS-powered fleet management solution for logistics companies with real-time tracking, driver monitoring, and route optimization.",
    iconName: "TruckIcon",
    features: [
      "Real-time GPS vehicle tracking",
      "Driver behavior monitoring & scoring",
      "Route optimization & geofencing",
      "Fuel consumption & cost tracking",
      "Maintenance scheduling & alerts",
      "Fleet analytics & performance reports",
    ],
    techStack: ["React Native", "Node.js", "Google Maps", "PostgreSQL", "MQTT"],
    badge: "Enterprise",
  },
  {
    slug: "ys-delivery",
    title: "YS Last-Mile Delivery App",
    tagline: "Smarter deliveries, happier customers",
    category: "mobile",
    description:
      "A complete last-mile delivery management platform with rider apps, customer tracking links, and automated dispatch algorithms.",
    iconName: "MapPinIcon",
    features: [
      "Automated delivery assignment & dispatch",
      "Live customer tracking with ETA",
      "Rider earnings & performance dashboard",
      "Proof of delivery with photo & signature",
      "Cash & digital payment reconciliation",
      "Route batching & zone management",
    ],
    techStack: ["React Native", "Node.js", "Socket.io", "Google Maps", "Stripe"],
    badge: "Popular",
  },
];
