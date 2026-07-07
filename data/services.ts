// data/services.ts
export interface Service {
  slug: string;
  title: string;
  category: "development" | "marketing" | "ai-tech" | "security-support" | "on-demand" | "hire-developers" | "ecommerce";
  description: string;
  iconName: string;
  features: string[];
  inDepthDetails: string;
  techStack?: string[];
  processSteps?: string[];
}

export const services: Service[] = [
  // ─── EXISTING CORE DEVELOPMENT SERVICES ──────────────────────────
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
    inDepthDetails: "Our web development department builds next-generation platforms engineered for speed, search engines, and conversion. From small-business websites to high-concurrency SaaS applications, we leverage modern server-side rendering, global edge caches, and secure RESTful backend architectures to guarantee a world-class customer experience.",
    techStack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"]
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
    inDepthDetails: "We engineer pixel-perfect, secure mobile apps that deliver fluid, native-grade interfaces. By using industry-leading cross-platform engines like React Native or Flutter, we deliver apps quickly while preserving full access to phone telemetry, background processing, and device capabilities.",
    techStack: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase", "Expo"]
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
    inDepthDetails: "Stop forcing your business workflows into rigid software boxes. We design bespoke systems tailored to automate your repetitive processes, securely aggregate database tables, and provide managers with executive insights dashboards.",
    techStack: [".NET", "Java Spring Boot", "Python", "Docker", "Kubernetes", "AWS"]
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
    inDepthDetails: "Harness the power of artificial intelligence to optimize operational parameters, automate complex document processing, or build custom customer-facing agents that speak your brand's voice.",
    techStack: ["Python", "TensorFlow", "PyTorch", "OpenAI API", "LangChain", "scikit-learn"]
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
    inDepthDetails: "Connect your physical sensors, machinery, or home appliances to secure, web-enabled dashboards. We write low-overhead firmware and scale high-concurrency event ingestion APIs.",
    techStack: ["Arduino", "Raspberry Pi", "MQTT", "AWS IoT", "Node-RED", "C/C++"]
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
    inDepthDetails: "Introduce cryptographic verification and decentralized ledger technology into your business. We build secure Web3 platforms, optimize gas usage, and audit blockchain transactions.",
    techStack: ["Solidity", "Ethereum", "Hardhat", "Web3.js", "IPFS", "Rust"]
  },
  {
    slug: "disaster-recovery-backup",
    title: "Disaster Recovery & Backup",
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
  },

  // ─── AI & BIG DATA SERVICES (from softsols.pk) ───────────────────
  {
    slug: "artificial-intelligence",
    title: "Artificial Intelligence Solutions",
    category: "ai-tech",
    description: "End-to-end AI solutions including machine learning, NLP, computer vision, and intelligent automation for business transformation.",
    iconName: "SparklesIcon",
    features: [
      "Machine Learning model development & deployment",
      "Natural Language Processing (NLP) & chatbots",
      "Computer vision & image recognition",
      "Intelligent process automation (IPA)",
      "AI-powered analytics & forecasting",
      "Custom AI strategy & consulting"
    ],
    inDepthDetails: "We deliver comprehensive artificial intelligence solutions that transform how businesses operate. From developing custom ML models to deploying enterprise AI pipelines, our team helps you automate complex decision-making, extract insights from unstructured data, and build intelligent products that learn and improve over time. Our AI solutions are production-grade, scalable, and tailored to your specific industry use case.",
    techStack: ["Python", "TensorFlow", "PyTorch", "OpenAI GPT", "Hugging Face", "LangChain", "MLflow", "AWS SageMaker"]
  },
  {
    slug: "sap-services",
    title: "SAP Services & Solutions",
    category: "ai-tech",
    description: "Expert SAP implementation, customization, migration, and support services for enterprise resource planning.",
    iconName: "BuildingOfficeIcon",
    features: [
      "SAP S/4HANA implementation & migration",
      "SAP FICO, MM, SD, HCM module configuration",
      "Custom ABAP development & enhancements",
      "SAP Business Intelligence & analytics",
      "SAP integration with third-party systems",
      "Post-go-live support & training"
    ],
    inDepthDetails: "Our certified SAP consultants bring deep expertise across all major SAP modules and industries. Whether you're implementing SAP for the first time, upgrading to S/4HANA, or optimizing an existing deployment, we provide end-to-end project management, configuration, custom development, and user training to ensure a smooth, successful SAP journey.",
    techStack: ["SAP S/4HANA", "SAP ECC", "ABAP", "SAP Fiori", "SAP BW/4HANA", "SAP Integration Suite"]
  },
  {
    slug: "big-data-services",
    title: "Big Data Services",
    category: "ai-tech",
    description: "Scalable big data architecture, real-time data pipelines, and advanced analytics platforms for data-driven enterprises.",
    iconName: "CircleStackIcon",
    features: [
      "Data lake & data warehouse architecture",
      "Real-time streaming data pipelines",
      "Hadoop, Spark & Kafka implementations",
      "Business intelligence dashboards",
      "ETL/ELT pipeline automation",
      "Data governance & quality management"
    ],
    inDepthDetails: "Unlock the full potential of your data with our big data engineering services. We design and build robust data infrastructure that can ingest, process, and analyze petabytes of structured and unstructured data. Our experts implement modern data stack solutions using cloud-native tools, enabling your teams to make faster, more confident decisions based on real-time insights.",
    techStack: ["Apache Spark", "Apache Kafka", "Hadoop", "Snowflake", "dbt", "Databricks", "AWS Glue", "Google BigQuery"]
  },

  // ─── E-COMMERCE SERVICES (from softsols.pk) ──────────────────────
  {
    slug: "ecommerce-shopping-ads",
    title: "eCommerce & Shopping Ads",
    category: "ecommerce",
    description: "Drive more sales with optimized Google Shopping campaigns, performance max ads, and eCommerce conversion strategies.",
    iconName: "ShoppingCartIcon",
    features: [
      "Google Shopping & Performance Max campaigns",
      "Product feed optimization & management",
      "Dynamic retargeting ad campaigns",
      "Conversion rate optimization (CRO)",
      "Amazon & marketplace ad management",
      "Analytics & ROI tracking setup"
    ],
    inDepthDetails: "Our eCommerce advertising specialists combine data-driven campaign management with deep product feed optimization to maximize your return on ad spend. We handle everything from Google Shopping setup and Merchant Center configuration to ongoing bid management and A/B testing. Whether you're running a Shopify store, WooCommerce shop, or custom eCommerce platform, we deliver measurable sales growth."
  },
  {
    slug: "shopify-app-development",
    title: "Shopify App Development",
    category: "ecommerce",
    description: "Custom Shopify apps, theme development, store optimization, and Shopify Plus solutions for growing e-commerce brands.",
    iconName: "ShoppingBagIcon",
    features: [
      "Custom Shopify app development (public & private)",
      "Shopify theme design & customization",
      "Shopify Plus enterprise solutions",
      "Third-party API & ERP integrations",
      "Store migration to Shopify",
      "Performance optimization & speed tuning"
    ],
    inDepthDetails: "We are a certified Shopify development partner with extensive experience building high-converting Shopify stores and custom apps. Our team handles everything from pixel-perfect theme customization to complex backend integrations with ERPs, 3PLs, and marketing tools. We specialize in Shopify Plus for enterprise brands requiring advanced checkout customization, B2B functionality, and multi-store management.",
    techStack: ["Shopify Liquid", "Shopify CLI", "Remix", "GraphQL Admin API", "Shopify Polaris", "Node.js"]
  },

  // ─── ON-DEMAND APP SERVICES (from softsols.pk) ───────────────────
  {
    slug: "on-demand-taxi-booking",
    title: "On-Demand Taxi Booking App",
    category: "on-demand",
    description: "Complete taxi & ride-hailing app solution with real-time GPS tracking, driver-rider matching, and seamless payment integration.",
    iconName: "TruckIcon",
    features: [
      "Real-time GPS tracking & route optimization",
      "Intelligent driver-rider matching algorithm",
      "In-app wallet & multiple payment gateways",
      "Surge pricing & dynamic fare calculation",
      "Driver & rider rating & review system",
      "Admin dashboard with live fleet monitoring"
    ],
    inDepthDetails: "Launch your own Uber-like taxi booking app with our complete ride-hailing solution. We build feature-rich passenger and driver apps for both iOS and Android, backed by a powerful admin dashboard. Our platform includes real-time GPS tracking, automated driver dispatching, multiple payment options, promo code management, and detailed analytics to help you grow your fleet business.",
    techStack: ["React Native", "Node.js", "Socket.io", "Google Maps API", "Stripe", "Firebase", "PostgreSQL"]
  },
  {
    slug: "medicine-delivery-app",
    title: "Medicine Delivery App",
    category: "on-demand",
    description: "HIPAA-compliant pharmacy and medicine delivery platform with prescription management, inventory control, and real-time order tracking.",
    iconName: "HeartIcon",
    features: [
      "Prescription upload & verification workflow",
      "Real-time medicine inventory management",
      "Scheduled & on-demand delivery options",
      "Pharmacist consultation chat feature",
      "Multiple pharmacy partner integration",
      "Secure patient health data management"
    ],
    inDepthDetails: "Our medicine delivery app solution enables pharmacies to launch their own branded delivery service or connect to a marketplace of local pharmacies. Patients can upload prescriptions, browse medicines, schedule deliveries, and track orders in real time. The platform includes a pharmacy management portal, delivery partner app, and a secure admin panel with compliance-ready data handling for regulated healthcare environments.",
    techStack: ["React Native", "Node.js", "PostgreSQL", "Twilio", "Stripe", "Google Maps", "Firebase Cloud Messaging"]
  },
  {
    slug: "grocery-delivery-solution",
    title: "Grocery Delivery Solution",
    category: "on-demand",
    description: "Full-featured online grocery ordering and delivery platform with real-time inventory, smart delivery slot management, and multi-store support.",
    iconName: "ShoppingCartIcon",
    features: [
      "Smart product catalog & category management",
      "Real-time inventory sync across locations",
      "Scheduled delivery slot booking",
      "Multi-store & dark store support",
      "Substitution management & smart suggestions",
      "Loyalty points & offers engine"
    ],
    inDepthDetails: "We build end-to-end grocery delivery platforms that power everything from independent stores to large supermarket chains. Our solution includes a customer app, picker/packer app, delivery partner app, and a comprehensive store management dashboard. Features like real-time inventory management, intelligent substitution suggestions, and delivery slot optimization ensure a seamless experience from cart to door.",
    techStack: ["React Native", "Flutter", "Node.js", "Redis", "PostgreSQL", "Stripe", "Google Maps API"]
  },
  {
    slug: "restaurant-table-reservation",
    title: "Restaurant Table Reservation App",
    category: "on-demand",
    description: "Modern restaurant booking and management platform with real-time table availability, pre-ordering, and guest management.",
    iconName: "ClipboardDocumentListIcon",
    features: [
      "Real-time table availability & booking engine",
      "Pre-arrival menu ordering & special requests",
      "Automated SMS & email booking confirmations",
      "Guest CRM & dining preference tracking",
      "Waitlist management & walk-in handling",
      "Restaurant analytics & peak hour reports"
    ],
    inDepthDetails: "Transform how restaurants manage their dining rooms with our intelligent reservation platform. Guests can browse availability, book tables, pre-order from the menu, and specify dietary requirements — all from a beautiful mobile app. Restaurant staff use a real-time floor management dashboard to handle bookings, manage waitlists, and track guest preferences. The result is smoother service, fewer no-shows, and happier diners.",
    techStack: ["React Native", "Next.js", "Node.js", "Socket.io", "Twilio SMS", "Stripe", "PostgreSQL"]
  },
  {
    slug: "laundry-services",
    title: "Laundry Service App",
    category: "on-demand",
    description: "On-demand laundry and dry cleaning app with pickup scheduling, service tracking, and contactless doorstep delivery.",
    iconName: "StarIcon",
    features: [
      "Doorstep pickup & delivery scheduling",
      "Service type selection (wash, dry clean, iron)",
      "Real-time order tracking with status updates",
      "Subscription & loyalty plan management",
      "Driver route optimization & assignment",
      "Digital invoice & payment processing"
    ],
    inDepthDetails: "Launch a professional laundry delivery service with our white-label app platform. Customers can schedule pickups, choose services, track their clothes in real time, and pay cashlessly. The business dashboard provides full visibility into orders, driver routes, and revenue. Our platform supports both standalone laundry businesses and marketplace models connecting multiple laundry partners.",
    techStack: ["React Native", "Node.js", "Google Maps", "Stripe", "Firebase", "PostgreSQL", "Socket.io"]
  },
  {
    slug: "ev-charging-app",
    title: "EV Charging Station App",
    category: "on-demand",
    description: "Smart EV charging app for locating stations, managing charging sessions, payments, and fleet charging analytics.",
    iconName: "BoltIcon",
    features: [
      "Real-time EV station locator with availability",
      "Smart charging session start & stop control",
      "In-app payment & digital wallet integration",
      "Fleet charging management & reporting",
      "Charging station owner dashboard",
      "OCPP protocol integration for hardware"
    ],
    inDepthDetails: "Our EV charging app connects drivers to the nearest available charging stations while giving station operators a powerful management platform. Drivers can find stations, check real-time availability, start charging remotely, and pay via the app. Fleet managers get consolidated billing, energy reports, and usage analytics. The platform is built on the OCPP standard, ensuring compatibility with all major EV charging hardware.",
    techStack: ["React Native", "Node.js", "OCPP 1.6/2.0", "MQTT", "Stripe", "PostgreSQL", "Google Maps API"]
  },
  {
    slug: "on-demand-food-delivery",
    title: "On-Demand Food Delivery App",
    category: "on-demand",
    description: "Full-stack food delivery platform with restaurant onboarding, real-time order tracking, and multi-zone delivery management.",
    iconName: "FireIcon",
    features: [
      "Multi-restaurant marketplace platform",
      "Real-time order tracking & live ETA",
      "Smart delivery zone & radius management",
      "Restaurant analytics & sales dashboards",
      "Promotional offers & discount engine",
      "Delivery partner earnings & payout management"
    ],
    inDepthDetails: "Build the next Uber Eats or DoorDash with our comprehensive food delivery platform. We deliver all three apps — customer, restaurant, and delivery partner — plus a super-admin panel. The platform supports single-restaurant and multi-restaurant marketplace models, with features like live GPS tracking, dynamic pricing, surge management, and detailed financial reporting for all stakeholders.",
    techStack: ["React Native", "Node.js", "Socket.io", "Redis", "Stripe", "Google Maps API", "Firebase", "MongoDB"]
  },
  {
    slug: "on-demand-home-service-app",
    title: "On-Demand Home Service App",
    category: "on-demand",
    description: "All-in-one home services platform connecting customers with vetted professionals for cleaning, plumbing, electrical, and more.",
    iconName: "WrenchScrewdriverIcon",
    features: [
      "Multi-category service booking (cleaning, plumbing, AC, etc.)",
      "Professional vetting & onboarding workflow",
      "Real-time professional tracking & ETA",
      "Instant & scheduled booking options",
      "In-app chat & video consultation",
      "Earnings & job management for professionals"
    ],
    inDepthDetails: "Our home services platform enables you to launch a marketplace connecting homeowners with skilled professionals across any service category. Customers browse services, view professional profiles with ratings, and book on-demand or in advance. Professionals manage their schedules, receive job notifications, and track their earnings. The admin panel gives you full control over service categories, pricing, and quality standards.",
    techStack: ["React Native", "Node.js", "Socket.io", "Google Maps", "Stripe", "Twilio", "PostgreSQL"]
  },
  {
    slug: "salon-services-booking",
    title: "Salon Services Booking App",
    category: "on-demand",
    description: "Digital booking platform for salons and beauty services with staff scheduling, client management, and integrated POS.",
    iconName: "ScissorsIcon",
    features: [
      "Online appointment booking with stylist selection",
      "Staff schedule & availability management",
      "Client history, preferences & loyalty tracking",
      "Automated booking reminders & notifications",
      "Integrated POS & cashless payment",
      "Business analytics & revenue reporting"
    ],
    inDepthDetails: "Modernize your salon or beauty business with a branded booking app that keeps your chairs full and clients coming back. Customers can browse services, choose their preferred stylist, and book appointments 24/7. Automated SMS and push reminders dramatically reduce no-shows. The management dashboard gives salon owners a complete view of staff productivity, revenue by service type, and client retention metrics.",
    techStack: ["React Native", "Next.js", "Node.js", "Stripe", "Twilio", "PostgreSQL", "Firebase"]
  },

  // ─── HIRE DEVELOPER SERVICES (from softsols.pk) ──────────────────
  {
    slug: "hire-net-developers",
    title: "Hire .NET Developers",
    category: "hire-developers",
    description: "Hire expert .NET developers with deep experience in ASP.NET Core, C#, Azure, and enterprise-grade application development.",
    iconName: "CodeBracketIcon",
    features: [
      "ASP.NET Core & .NET 8 web API development",
      "C# enterprise application architecture",
      "Microsoft Azure cloud integration",
      "Entity Framework & SQL Server expertise",
      "Blazor & Razor Pages front-end development",
      "Legacy .NET Framework migration"
    ],
    inDepthDetails: "Our vetted .NET developers bring proven expertise in building scalable, high-performance applications on the Microsoft technology stack. Whether you need to build a new web API, modernize a legacy system, or integrate with Azure services, our developers seamlessly embed in your team. All candidates are pre-screened on technical skills, communication, and code quality.",
    techStack: [".NET 8", "ASP.NET Core", "C#", "Azure", "SQL Server", "Entity Framework", "Blazor"],
    processSteps: ["Define requirements", "Review matched candidates within 48hrs", "Technical interview", "Trial engagement", "Scale team"]
  },
  {
    slug: "hire-laravel-developers",
    title: "Hire Laravel Developers",
    category: "hire-developers",
    description: "Hire senior Laravel developers experienced in building scalable PHP applications, REST APIs, and complex business logic systems.",
    iconName: "CodeBracketIcon",
    features: [
      "Laravel 10/11 application development",
      "RESTful API design & development",
      "Eloquent ORM & database optimization",
      "Laravel Queue, Events & Broadcasting",
      "Livewire & Inertia.js full-stack expertise",
      "Laravel Forge & Envoyer deployment"
    ],
    inDepthDetails: "Hire dedicated Laravel developers who excel at building clean, maintainable PHP applications. From MVPs to enterprise SaaS platforms, our Laravel experts follow best practices including TDD, SOLID principles, and CI/CD deployment automation. They integrate quickly with your existing team and processes to deliver results from day one.",
    techStack: ["Laravel", "PHP 8.x", "MySQL", "Redis", "Vue.js", "Livewire", "Docker"],
    processSteps: ["Share job requirements", "Receive 3 matched profiles", "30-min video interview", "Start in 3 days", "Monthly flexible contract"]
  },
  {
    slug: "hire-ai-developers",
    title: "Hire AI Developers",
    category: "hire-developers",
    description: "Hire specialized AI & machine learning engineers to build intelligent systems, LLM applications, and automated data pipelines.",
    iconName: "CpuChipIcon",
    features: [
      "LLM fine-tuning & RAG system development",
      "ML model training, evaluation & deployment",
      "NLP pipeline & conversational AI development",
      "Computer vision & image processing systems",
      "MLOps & model monitoring infrastructure",
      "AI API integration (OpenAI, Anthropic, Gemini)"
    ],
    inDepthDetails: "Our AI developers combine strong software engineering with deep machine learning expertise. Whether you need to build a custom GPT-based assistant, train a specialized computer vision model, or architect a complete MLOps pipeline, our engineers deliver production-ready AI systems. We source only developers with proven ML track records and hands-on experience with modern LLM frameworks.",
    techStack: ["Python", "LangChain", "OpenAI API", "Hugging Face", "PyTorch", "TensorFlow", "FastAPI", "Docker"],
    processSteps: ["Share AI project scope", "AI developer matching (48hr)", "Technical assessment", "Onboarding call", "Agile sprints start"]
  },
  {
    slug: "hire-react-native-developers",
    title: "Hire React Native Developers",
    category: "hire-developers",
    description: "Hire expert React Native developers to build cross-platform iOS and Android apps with native performance and beautiful UI.",
    iconName: "PhoneIcon",
    features: [
      "Cross-platform iOS & Android app development",
      "Expo & bare workflow expertise",
      "React Navigation & deep linking",
      "Native module integration & bridging",
      "Redux, Zustand & React Query state management",
      "App Store & Play Store deployment"
    ],
    inDepthDetails: "Our React Native developers build apps that are virtually indistinguishable from native — because they are. We leverage the latest Expo SDK, New Architecture (Fabric), and native modules to deliver buttery-smooth animations and device integrations. Our developers have shipped apps across health, fintech, retail, and logistics with 4.5+ star ratings on both stores.",
    techStack: ["React Native", "Expo", "TypeScript", "Redux", "React Query", "Firebase", "REST/GraphQL"],
    processSteps: ["Define app requirements", "Receive matched profiles", "Code review session", "1-week trial sprint", "Full engagement"]
  },
  {
    slug: "hire-android-developers",
    title: "Hire Android Developers",
    category: "hire-developers",
    description: "Hire native Android developers with expertise in Kotlin, Jetpack Compose, and building high-performance Play Store applications.",
    iconName: "PhoneIcon",
    features: [
      "Native Android development with Kotlin",
      "Jetpack Compose modern UI toolkit",
      "MVVM & Clean Architecture patterns",
      "Coroutines & Flow for async programming",
      "Room, DataStore & local data management",
      "Google Play Store submission & compliance"
    ],
    inDepthDetails: "Hire dedicated Android developers who build apps the right way — with clean architecture, comprehensive testing, and performance optimization. Our Kotlin-first developers are up to date with the latest Android SDK, Material 3 design, and Jetpack libraries. From new app builds to legacy Java migrations, they deliver modern Android apps that delight users.",
    techStack: ["Kotlin", "Jetpack Compose", "Android SDK", "Room", "Retrofit", "Hilt", "Firebase"],
    processSteps: ["Submit requirements", "Shortlisted profiles in 24hrs", "Technical interview", "Background verification", "Start immediately"]
  },
  {
    slug: "hire-ios-developers",
    title: "Hire iOS Developers",
    category: "hire-developers",
    description: "Hire skilled iOS developers proficient in Swift, SwiftUI, and building premium Apple ecosystem applications.",
    iconName: "PhoneIcon",
    features: [
      "Native iOS development with Swift & SwiftUI",
      "UIKit & SwiftUI combined app development",
      "Core Data, CloudKit & iCloud sync",
      "Combine & async/await concurrency patterns",
      "ARKit, MapKit & Core Location integration",
      "App Store review process & guidelines expertise"
    ],
    inDepthDetails: "Our iOS developers live and breathe the Apple ecosystem. They build Swift-first, SwiftUI-powered apps with gorgeous animations, accessibility compliance, and seamless iCloud integration. Whether you're building a consumer app or an enterprise iOS solution, our developers bring attention to detail that gets apps featured on the App Store.",
    techStack: ["Swift", "SwiftUI", "UIKit", "Xcode", "Core Data", "Combine", "Firebase", "REST APIs"],
    processSteps: ["Define iOS project", "Matched profiles (48hr)", "Portfolio review", "Technical deep-dive", "Dedicated engagement"]
  },
  {
    slug: "hire-devops-engineers",
    title: "Hire DevOps Engineers",
    category: "hire-developers",
    description: "Hire experienced DevOps engineers to build CI/CD pipelines, manage cloud infrastructure, and automate your deployment workflows.",
    iconName: "ServerIcon",
    features: [
      "CI/CD pipeline setup (GitHub Actions, Jenkins, GitLab)",
      "AWS, GCP & Azure cloud infrastructure management",
      "Docker & Kubernetes container orchestration",
      "Infrastructure as Code with Terraform & Ansible",
      "Monitoring & alerting with Prometheus & Grafana",
      "Security hardening & compliance automation"
    ],
    inDepthDetails: "Our DevOps engineers reduce deployment friction and increase system reliability through automation. They design and maintain cloud infrastructure that scales automatically, recover from failures gracefully, and deploy code safely multiple times a day. From zero-downtime deployments to multi-region disaster recovery, they bring enterprise-grade reliability to your engineering org.",
    techStack: ["AWS/GCP/Azure", "Kubernetes", "Docker", "Terraform", "GitHub Actions", "Prometheus", "Grafana"],
    processSteps: ["Describe infrastructure needs", "DevOps profile matching", "Architecture review call", "Infrastructure audit", "Ongoing management"]
  },
  {
    slug: "hire-nodejs-developers",
    title: "Hire Node.js Developers",
    category: "hire-developers",
    description: "Hire senior Node.js developers to build high-throughput REST APIs, real-time applications, and scalable microservices.",
    iconName: "CodeBracketIcon",
    features: [
      "Express.js & Fastify REST API development",
      "Real-time WebSocket & Socket.io applications",
      "Microservices & event-driven architecture",
      "GraphQL API development with Apollo",
      "MongoDB, PostgreSQL & Redis integration",
      "Message queue systems (RabbitMQ, Kafka)"
    ],
    inDepthDetails: "Hire Node.js developers who understand non-blocking I/O, event-driven patterns, and horizontal scaling. Our Node.js engineers have built systems handling millions of requests per day across industries including fintech, logistics, and social platforms. They bring strong TypeScript skills, solid testing practices, and experience with both monolithic and microservices architectures.",
    techStack: ["Node.js", "TypeScript", "Express.js", "Fastify", "GraphQL", "PostgreSQL", "MongoDB", "Redis"],
    processSteps: ["Share backend requirements", "Matched candidates (24-48hr)", "Live coding assessment", "Team introduction", "Sprint planning begins"]
  },
  {
    slug: "hire-php-developers",
    title: "Hire PHP Developers",
    category: "hire-developers",
    description: "Hire professional PHP developers experienced in modern PHP 8.x, WordPress, Laravel, and high-performance web application development.",
    iconName: "CodeBracketIcon",
    features: [
      "Modern PHP 8.x application development",
      "WordPress custom theme & plugin development",
      "Laravel & Symfony framework expertise",
      "RESTful & SOAP API development",
      "MySQL & database performance optimization",
      "Legacy PHP codebase modernization"
    ],
    inDepthDetails: "Despite newer technologies, PHP powers over 77% of the web — and our PHP developers know it deeply. From custom WordPress builds to full-scale Laravel SaaS applications, our developers write clean, typed PHP that is maintainable and fast. They follow PSR standards, use Composer effectively, and are experienced with performance tools like OPcache and Redis caching.",
    techStack: ["PHP 8.x", "Laravel", "Symfony", "WordPress", "MySQL", "Composer", "Docker", "Redis"],
    processSteps: ["List PHP project scope", "Profiles within 48hrs", "Technical interview", "Code quality check", "Immediate start"]
  },
  {
    slug: "hire-reactjs-developers",
    title: "Hire React.js Developers",
    category: "hire-developers",
    description: "Hire expert React.js developers to build lightning-fast SPAs, component libraries, and modern front-end web applications.",
    iconName: "CodeBracketIcon",
    features: [
      "React 18 & concurrent features expertise",
      "Next.js full-stack application development",
      "Redux Toolkit, Zustand & React Query",
      "Component library development (Storybook)",
      "Performance optimization & lazy loading",
      "Accessibility (WCAG 2.1) compliance"
    ],
    inDepthDetails: "Our React.js developers craft high-performance user interfaces that load fast, feel smooth, and scale with your product. They bring expertise in the full React ecosystem from state management to code splitting to server-side rendering. Our developers have contributed to open source, have extensive TypeScript experience, and follow atomic design principles for scalable component architecture.",
    techStack: ["React 18", "Next.js", "TypeScript", "Redux Toolkit", "React Query", "Vite", "Storybook"],
    processSteps: ["Define frontend project", "Matched profiles (24hr)", "Technical assessment", "Component showcase review", "Engagement starts"]
  },
  {
    slug: "hire-angular-developers",
    title: "Hire Angular Developers",
    category: "hire-developers",
    description: "Hire dedicated Angular developers with expertise in enterprise-scale SPAs, RxJS, NgRx, and Angular Material design systems.",
    iconName: "CodeBracketIcon",
    features: [
      "Angular 17+ standalone components & signals",
      "RxJS reactive programming & operators",
      "NgRx state management implementation",
      "Angular Material & CDK custom components",
      "Micro-frontend architecture with Module Federation",
      "Unit & E2E testing with Karma, Jasmine & Cypress"
    ],
    inDepthDetails: "Angular is the framework of choice for complex enterprise frontends, and our Angular developers have mastered it. From large-scale banking portals to healthcare dashboards, they architect scalable Angular applications with strong typing, reactive data flows, and comprehensive test coverage. Their code is clean, documented, and ready for your entire team to maintain.",
    techStack: ["Angular 17", "TypeScript", "RxJS", "NgRx", "Angular Material", "Jest", "Cypress"],
    processSteps: ["Share Angular project scope", "Expert profiles in 48hr", "Architecture discussion", "Technical screening", "Sprint 1 kickoff"]
  },
  {
    slug: "hire-flutter-developers",
    title: "Hire Flutter Developers",
    category: "hire-developers",
    description: "Hire expert Flutter developers to build stunning cross-platform mobile and web apps from a single Dart codebase.",
    iconName: "PhoneIcon",
    features: [
      "Flutter mobile app for iOS & Android",
      "Flutter Web & Desktop application development",
      "Custom widget design & animation",
      "BLoC, Riverpod & GetX state management",
      "Firebase & REST API integration",
      "App Store & Play Store publishing"
    ],
    inDepthDetails: "Flutter has revolutionized cross-platform development, and our Flutter developers are at the cutting edge. They build apps with pixel-perfect UIs, smooth 60fps animations, and native performance across iOS, Android, web, and desktop from a single codebase. Our developers are proficient in Dart, skilled with all major Flutter state management solutions, and experienced shipping apps across multiple platforms.",
    techStack: ["Flutter", "Dart", "BLoC", "Riverpod", "Firebase", "REST APIs", "Hive", "Dio"],
    processSteps: ["Define app requirements", "Flutter developer matching", "Portfolio & code review", "Technical interview", "Flexible contract"]
  },
  {
    slug: "hire-python-developers",
    title: "Hire Python Developers",
    category: "hire-developers",
    description: "Hire versatile Python developers for web backends, data engineering, machine learning, and automation scripting projects.",
    iconName: "CodeBracketIcon",
    features: [
      "Django & FastAPI web application development",
      "Data engineering & ETL pipeline automation",
      "Machine learning & AI model development",
      "Web scraping & data extraction systems",
      "Celery task queuing & background jobs",
      "Python scripting & process automation"
    ],
    inDepthDetails: "Python's versatility makes it the go-to language across web, data, AI, and automation — and our Python developers excel in all these domains. Whether you need a high-performance FastAPI backend, a scikit-learn ML pipeline, or a Django CMS, our developers bring clean, Pythonic code with comprehensive type hints and test coverage. We match you with specialists whose Python experience aligns with your specific use case.",
    techStack: ["Python 3.12", "Django", "FastAPI", "Celery", "SQLAlchemy", "Pandas", "scikit-learn", "Docker"],
    processSteps: ["Describe Python project", "Matched profiles in 48hr", "Technical assessment", "Pair programming session", "Full engagement"]
  },
  {
    slug: "hire-data-engineers",
    title: "Hire Data Engineers",
    category: "hire-developers",
    description: "Hire senior data engineers to design and build data pipelines, warehouses, and real-time streaming architectures.",
    iconName: "CircleStackIcon",
    features: [
      "Data pipeline design & ETL/ELT development",
      "Data warehouse modeling (Snowflake, BigQuery, Redshift)",
      "Apache Spark & Kafka stream processing",
      "dbt data transformation & documentation",
      "Data quality monitoring & alerting",
      "Cloud data platform migration & optimization"
    ],
    inDepthDetails: "Our data engineers build the robust data infrastructure that makes analytics teams effective. They design data models, build reliable ingestion pipelines, and ensure data quality at every stage. With expertise in modern data stack tools like dbt, Airbyte, and Dagster, they implement scalable solutions that reduce pipeline failures, cut data freshness latency, and give analysts clean, trusted data to work with.",
    techStack: ["Apache Spark", "dbt", "Snowflake", "Airflow", "Kafka", "Python", "BigQuery", "Airbyte"],
    processSteps: ["Share data engineering needs", "Matched profiles (48hr)", "Architecture design review", "Technical assessment", "Team integration"]
  }
];
