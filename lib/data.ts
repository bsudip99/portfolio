/**
 * Single source of truth for all portfolio content.
 * Everything here is taken from Sudip Bhandari's CV (December 2026 revision).
 */

export const profile = {
  name: "Sudip Bhandari",
  firstName: "Sudip",
  role: "Senior Software Engineer",
  focus: "Backend, Microservices & Cloud Systems",
  location: "Kathmandu, Nepal",
  locality: "Bhaktapur",
  timezone: "Asia/Kathmandu",
  yearsExperience: 7,
  email: "sudip.official99@gmail.com",
  resume: "/sudip-bhandari-resume.pdf",
  socials: {
    github: "https://github.com/bsudip99",
    linkedin: "https://www.linkedin.com/in/sudip-bhandari-91ba3920b/",
  },
  headline: "I build the backends behind moving buses and busy checkouts.",
  intro:
    "Senior backend engineer in Kathmandu with 7+ years in PHP and Laravel, Go and Node.js. Right now I'm building real-time GPS tracking and passenger notifications for intercity buses at Eyaatri.",
  summary:
    "Most of my work is REST API design, PostgreSQL and MySQL schemas, indexing and production migrations, Redis, background jobs and event-driven systems. I own services from the first design sketch to the incident channel, and I work daily with AI coding agents: I split problems into agent-sized tasks, write the rules and approval gates they work under, and check what they produce against the code, raw logs and real data before it ships.",
  seoDescription:
    "Sudip Bhandari is a senior backend engineer in Kathmandu, Nepal with 7+ years in PHP/Laravel, Go and Node.js, building real-time tracking, event-driven microservices and e-commerce integrations on AWS.",
} as const;

export type Role = {
  id: string;
  title: string;
  company: string;
  product?: string;
  location: string;
  start: string; // ISO yyyy-mm
  end: string | null;
  period: string;
  summary: string;
  stack: string[];
  groups: { theme: string; points: string[] }[];
};

export const experience: Role[] = [
  {
    id: "metalogic",
    title: "Senior Software Engineer",
    company: "Metalogic",
    product: "Eyaatri",
    location: "Kathmandu",
    start: "2026-02",
    end: null,
    period: "Feb 2026 – now",
    summary:
      "Real-time bus tracking, a multi-stage journey engine and passenger notifications for intercity trips, shipped to AWS.",
    stack: ["Go", "Gin", "PostGIS", "Redis", "NATS JetStream", "AWS ECS Fargate", "GitHub Actions"],
    groups: [
      {
        theme: "Tracking and journeys",
        points: [
          "Built and deployed a real-time GPS tracking and geofencing microservice in Go (Gin, PostGIS, Redis, NATS JetStream) that ingests live vehicle telemetry and drives a multi-stage journey engine for intercity bus trips.",
          "Integrated physical GPS hardware through a Traccar server (JT808 protocol) and built a JT808 device simulator to test the full device-to-notification chain on the real Kathmandu–Pokhara route.",
          "Automated geofence registration in the trip lifecycle with scheduled background jobs, a polling fallback, retries and audit events.",
          "Designed REST APIs for the passenger “Track My Bus” experience: live tracking, ETA, OTP/QR boarding and a journey timeline. Built recent-search APIs for the bus and flight modules with 24-hour expiry.",
        ],
      },
      {
        theme: "Messaging and data",
        points: [
          "Developed an event-driven notification microservice that sends SMS and email passenger alerts through NATS JetStream, verified end to end with real devices and real SMS delivery in UAT.",
          "Designed and reviewed PostgreSQL migrations on shared environments, including aligning ID types across services so real passenger bookings trigger notifications.",
          "Secured service-to-service webhooks with HMAC signature verification that rejects invalid or missing signatures.",
        ],
      },
      {
        theme: "Cloud and incidents",
        points: [
          "Deployed services to UAT and production on AWS ECS Fargate with ALB, RDS, ElastiCache and CloudWatch, using GitHub Actions (OIDC) CI/CD across DEV, staging, UAT and production.",
          "Diagnosed and resolved production incidents from CloudWatch logs, including security-group misconfigurations and a push-to-pull NATS consumer migration.",
        ],
      },
      {
        theme: "AI-agent workflow",
        points: [
          "Set up and directed AI coding agent workflows for core implementation work: plan-first briefs, strict approval gates and raw-log verification rules.",
          "Audited AI-generated code against production logs and live telemetry, catching security and architecture defects before deployment.",
        ],
      },
    ],
  },
  {
    id: "matat",
    title: "Senior Software Engineer",
    company: "Matat Technologies",
    location: "Kathmandu",
    start: "2024-07",
    end: "2026-01",
    period: "Jul 2024 – Jan 2026",
    summary:
      "Led web and e-commerce projects end to end, from requirements to post-launch support, including L'Occitane on Shopify Plus.",
    stack: ["Laravel", "Node.js", "Vue.js", "Shopify Plus", "WooCommerce", "PostgreSQL", "MariaDB", "RunCloud"],
    groups: [
      {
        theme: "Delivery",
        points: [
          "Led web and e-commerce projects end to end, from requirement analysis and technical planning through development, testing, deployment and post-production support (Nihumim, Negev Transport).",
          "Played a key role in delivering the L'Occitane Shopify project: custom development, checkout enhancements, third-party integrations and platform optimization.",
          "Worked with product managers, designers and QA to ship releases on schedule.",
        ],
      },
      {
        theme: "Commerce engineering",
        points: [
          "Built custom features on Shopify Plus and WooCommerce, including Laravel-based Shopify apps for product and order sync and ERP-to-Shopify stock and catalog integration.",
          "Designed backend systems and REST APIs in PHP (Laravel) and Node.js, with Vue.js frontends on top.",
        ],
      },
      {
        theme: "Data and operations",
        points: [
          "Designed and tuned PostgreSQL and MySQL/MariaDB databases for data integrity, performance and secure access control.",
          "Managed servers and deployments with RunCloud (environments, domains, SSL, deploy workflows) and monitored performance, security and stability in production.",
        ],
      },
    ],
  },
  {
    id: "coding-mountain",
    title: "Software Engineer",
    company: "Coding Mountain",
    location: "Lalitpur",
    start: "2022-11",
    end: "2024-06",
    period: "Nov 2022 – Jun 2024",
    summary:
      "Backend applications in Node.js, Laravel and Symfony, containerized and shipped through Kubernetes and CI/CD.",
    stack: ["Node.js", "Laravel", "Symfony", "React", "Vue.js", "Docker", "Kubernetes"],
    groups: [
      {
        theme: "Engineering",
        points: [
          "Built scalable backend applications with Node.js, PHP Laravel and Symfony, with React.js and Vue.js frontends.",
          "Containerized applications with Docker and used Kubernetes and CI/CD pipelines to deploy and scale microservice-based systems.",
          "Traced bugs and performance bottlenecks to their root cause across application layers, improving reliability.",
        ],
      },
      {
        theme: "Design and team",
        points: [
          "Contributed to system design and database architecture, and maintained the technical design documentation.",
          "Worked in Agile/Scrum teams with frontend, backend, UI/UX and QA engineers through sprint planning and retrospectives.",
        ],
      },
    ],
  },
  {
    id: "codefusion",
    title: "Software Engineer",
    company: "Codefusion Technology",
    location: "Kathmandu",
    start: "2021-08",
    end: "2022-11",
    period: "Aug 2021 – Nov 2022",
    summary: "Multi-tier enterprise web applications in Laravel and Node.js on MySQL and Oracle.",
    stack: ["Laravel", "Node.js", "React", "MySQL", "Oracle"],
    groups: [
      {
        theme: "Engineering",
        points: [
          "Developed multi-tier enterprise web applications with Laravel and Node.js, integrated with React.js frontends.",
          "Designed backend services and relational databases on MySQL and Oracle, including schemas, tables and stored procedures.",
          "Wrote testable code and handled analysis, testing and debugging in an Agile workflow.",
        ],
      },
    ],
  },
  {
    id: "axis",
    title: "Web Developer",
    company: "Axis Investment and Development",
    location: "Kathmandu",
    start: "2019-06",
    end: "2021-03",
    period: "Jun 2019 – Mar 2021",
    summary: "Websites and server-side applications in CodeIgniter and MySQL, tuned for speed.",
    stack: ["CodeIgniter", "MySQL", "jQuery", "Ajax", "Git"],
    groups: [
      {
        theme: "Engineering",
        points: [
          "Built websites and server-side applications with CodeIgniter and MySQL, including API integrations.",
          "Made sites faster through caching, image compression and code minification.",
          "Implemented client-side interactivity with jQuery and Ajax, tested across browsers and devices.",
        ],
      },
    ],
  },
];

export type ArchNode = { id: string; label: string; detail: string; x: number; y: number };
export type ArchEdge = { from: string; to: string; label?: string };

export type Project = {
  id: string;
  name: string;
  client: string;
  year: string;
  kind: string;
  tagline: string;
  problem: string;
  solution: string[];
  highlights: string[];
  stack: string[];
  roleId: string;
  links?: { label: string; href: string }[];
  architecture?: { nodes: ArchNode[]; edges: ArchEdge[] };
};

export const projects: Project[] = [
  {
    id: "eyaatri-tracking",
    name: "Track My Bus",
    client: "Eyaatri",
    year: "2026",
    kind: "Real-time tracking and notifications",
    tagline:
      "Live GPS tracking, geofenced journey stages and passenger SMS/email alerts for intercity buses.",
    problem:
      "Passengers on intercity routes had no reliable way to see where their bus was, when it would arrive, or when to board. The data existed in GPS units on the buses, but nothing turned it into trip events people could act on.",
    solution: [
      "GPS hardware reports over JT808 to a Traccar server, which forwards positions to a Go (Gin) tracking service.",
      "The tracking service matches positions against PostGIS geofences and advances a multi-stage journey engine for each trip.",
      "Journey events go out on NATS JetStream; a separate notification service consumes them and sends SMS and email alerts.",
      "Geofences register automatically as trips are scheduled, with a polling fallback, retries and audit events.",
      "Passenger APIs expose live position, ETA, OTP/QR boarding and a journey timeline for the mobile app.",
    ],
    highlights: [
      "Built a JT808 device simulator to replay the full device-to-notification chain on the real Kathmandu–Pokhara route.",
      "Verified end to end in UAT with real devices and real SMS delivery.",
      "Moved a NATS consumer from push to pull during a production incident traced through CloudWatch.",
      "HMAC-signed service-to-service webhooks that reject invalid or missing signatures.",
    ],
    stack: ["Go", "Gin", "PostGIS", "Redis", "NATS JetStream", "Traccar", "AWS ECS Fargate", "RDS", "ElastiCache", "GitHub Actions"],
    roleId: "metalogic",
    architecture: {
      nodes: [
        { id: "gps", label: "GPS unit", detail: "JT808", x: 8, y: 50 },
        { id: "traccar", label: "Traccar", detail: "device gateway", x: 26, y: 50 },
        { id: "tracking", label: "Tracking service", detail: "Go, Gin", x: 47, y: 50 },
        { id: "postgis", label: "PostGIS + Redis", detail: "geofences, positions", x: 47, y: 16 },
        { id: "nats", label: "NATS JetStream", detail: "journey events", x: 68, y: 50 },
        { id: "notify", label: "Notification service", detail: "SMS and email", x: 89, y: 28 },
        { id: "api", label: "Passenger API", detail: "ETA, OTP/QR, timeline", x: 89, y: 74 },
      ],
      edges: [
        { from: "gps", to: "traccar" },
        { from: "traccar", to: "tracking" },
        { from: "tracking", to: "postgis" },
        { from: "tracking", to: "nats" },
        { from: "nats", to: "notify" },
        { from: "nats", to: "api" },
      ],
    },
  },
  {
    id: "loccitane",
    name: "L'Occitane on Shopify Plus",
    client: "L'Occitane",
    year: "2024–25",
    kind: "Enterprise e-commerce",
    tagline: "Custom development, checkout enhancements and third-party integrations for a global beauty brand.",
    problem:
      "A large catalog and a demanding checkout had to run on Shopify Plus while staying connected to the brand's third-party systems.",
    solution: [
      "Custom storefront and backend development on Shopify Plus.",
      "Checkout enhancements within the Shopify Plus extension model.",
      "Third-party integrations and platform performance work.",
    ],
    highlights: ["Played a key delivery role at Matat Technologies, from build through optimization."],
    stack: ["Shopify Plus", "Laravel", "Node.js", "REST APIs"],
    roleId: "matat",
  },
  {
    id: "erp-shopify",
    name: "ERP-to-Shopify sync",
    client: "Matat Technologies clients",
    year: "2024–25",
    kind: "Commerce integration",
    tagline: "Laravel-based Shopify apps that keep products, orders, stock and catalogs in step with the ERP.",
    problem:
      "Stores were managing stock and catalog data in an ERP and re-keying it into Shopify, so inventory drifted and orders didn't flow back.",
    solution: [
      "Laravel Shopify apps for two-way product and order sync.",
      "ERP-to-Shopify mapping for inventory levels and catalog structure.",
      "Background jobs to keep sync off the request path.",
    ],
    highlights: ["Also built custom WooCommerce features for stores outside Shopify."],
    stack: ["Laravel", "Shopify Plus", "WooCommerce", "MySQL", "PostgreSQL"],
    roleId: "matat",
  },
  {
    id: "nihumim-negev",
    name: "Nihumim and Negev Transport",
    client: "Matat Technologies clients",
    year: "2024–25",
    kind: "Product delivery",
    tagline: "An online digital album and a transport company platform, led from requirements to post-launch support.",
    problem: "Two clients needed complete web products, not just features: someone to own scope, build, release and support.",
    solution: [
      "Requirement analysis and technical planning with product, design and QA.",
      "Laravel and Node.js backends with Vue.js frontends.",
      "Deployments on RunCloud with environments, domains and SSL, then production monitoring.",
    ],
    highlights: ["Owned both projects end to end, including post-production support."],
    stack: ["Laravel", "Node.js", "Vue.js", "RunCloud", "MariaDB"],
    roleId: "matat",
  },
  {
    id: "public-sector",
    name: "Government and development systems",
    client: "Public sector and World Bank-affiliated",
    year: "2019–22",
    kind: "Public sector",
    tagline:
      "Social Vulnerability Information System, an e-government application, Susasan, IRD-approved billing software and the Rural Enterprise and Economic Development project.",
    problem: "Public-sector systems with strict data rules, many user roles and long lifespans.",
    solution: [
      "Relational schemas, stored procedures and multi-tier web applications.",
      "Billing software approved by Nepal's Inland Revenue Department (IRD).",
    ],
    highlights: ["Work on the World Bank-affiliated Rural Enterprise and Economic Development Project."],
    stack: ["Laravel", "CodeIgniter", "MySQL", "Oracle"],
    roleId: "codefusion",
  },
  {
    id: "business-apps",
    name: "Business applications",
    client: "Small and mid-size businesses",
    year: "2019–22",
    kind: "Line-of-business software",
    tagline:
      "Pharmacy management, grocery POS and inventory, attendance and property management, a home tuition platform, e-commerce and classified-ads sites, and the Shipos WordPress plugin.",
    problem: "Day-to-day operations running on paper and spreadsheets.",
    solution: [
      "Inventory, POS and attendance systems built on CodeIgniter, Laravel and MySQL.",
      "WordPress plugin development (Shipos) and e-commerce builds.",
    ],
    highlights: ["Sped up sites with caching, image compression and minification."],
    stack: ["CodeIgniter", "Laravel", "MySQL", "jQuery", "WordPress"],
    roleId: "axis",
  },
];

export type SkillGroup = {
  id: string;
  title: string;
  blurb: string;
  skills: string[];
  span: "wide" | "tall" | "base";
};

export const skillGroups: SkillGroup[] = [
  {
    id: "lang",
    title: "Languages and frameworks",
    blurb: "Most of my years are in PHP and Laravel. Go is where my newest services live.",
    skills: ["PHP", "Laravel", "Symfony", "CodeIgniter", "Go", "Gin", "Node.js", "JavaScript", "Python", "REST APIs", "Microservices"],
    span: "wide",
  },
  {
    id: "data",
    title: "Databases",
    blurb: "Schema design, indexing, query tuning and production migrations.",
    skills: ["PostgreSQL", "PostGIS", "MySQL", "MariaDB", "MS SQL Server", "Oracle", "Redis"],
    span: "tall",
  },
  {
    id: "msg",
    title: "Messaging and real-time",
    blurb: "Events in, alerts out.",
    skills: ["NATS JetStream", "WebSockets", "Asynq", "HMAC webhooks"],
    span: "base",
  },
  {
    id: "cloud",
    title: "Cloud and DevOps",
    blurb: "From a RunCloud box to ECS Fargate behind an ALB.",
    skills: ["AWS ECS Fargate", "RDS", "ElastiCache", "ALB", "CloudWatch", "IAM", "Docker", "Kubernetes", "GitHub Actions", "Nginx", "Linux", "RunCloud"],
    span: "wide",
  },
  {
    id: "ai",
    title: "AI engineering workflow",
    blurb: "Agents write code; I decide what ships.",
    skills: ["AI coding agents", "Plan-first briefs", "Approval gates", "Log analysis", "System verification"],
    span: "base",
  },
  {
    id: "commerce",
    title: "E-commerce",
    blurb: "Stores that stay in sync with the back office.",
    skills: ["Shopify Plus", "WooCommerce", "WordPress plugins", "ERP integration"],
    span: "base",
  },
  {
    id: "front",
    title: "Frontend",
    blurb: "Enough to ship the whole feature.",
    skills: ["Vue.js", "React", "jQuery", "Ajax", "HTML"],
    span: "base",
  },
  {
    id: "practice",
    title: "Testing and practice",
    blurb: "",
    skills: ["Go race-detector tests", "Regression tests", "Agile/Scrum", "Jira", "GitHub", "Bitbucket"],
    span: "base",
  },
];

/** Which roles used a given skill, derived from the experience entries in the CV. */
export const skillUsage: Record<string, string[]> = {
  PHP: ["matat", "coding-mountain", "codefusion", "axis"],
  Laravel: ["matat", "coding-mountain", "codefusion"],
  Symfony: ["coding-mountain"],
  CodeIgniter: ["axis"],
  Go: ["metalogic"],
  Gin: ["metalogic"],
  "Node.js": ["matat", "coding-mountain", "codefusion"],
  "REST APIs": ["metalogic", "matat"],
  Microservices: ["metalogic", "coding-mountain"],
  PostgreSQL: ["metalogic", "matat"],
  PostGIS: ["metalogic"],
  MySQL: ["matat", "codefusion", "axis"],
  MariaDB: ["matat"],
  Oracle: ["codefusion"],
  Redis: ["metalogic"],
  "NATS JetStream": ["metalogic"],
  "HMAC webhooks": ["metalogic"],
  "AWS ECS Fargate": ["metalogic"],
  RDS: ["metalogic"],
  ElastiCache: ["metalogic"],
  ALB: ["metalogic"],
  CloudWatch: ["metalogic"],
  Docker: ["coding-mountain"],
  Kubernetes: ["coding-mountain"],
  "GitHub Actions": ["metalogic"],
  RunCloud: ["matat"],
  "AI coding agents": ["metalogic"],
  "Plan-first briefs": ["metalogic"],
  "Approval gates": ["metalogic"],
  "Log analysis": ["metalogic"],
  "System verification": ["metalogic"],
  "Shopify Plus": ["matat"],
  WooCommerce: ["matat"],
  "ERP integration": ["matat"],
  "Vue.js": ["matat", "coding-mountain"],
  React: ["coding-mountain", "codefusion"],
  jQuery: ["axis"],
  Ajax: ["axis"],
  "Agile/Scrum": ["coding-mountain", "codefusion"],
};

export const workflow = [
  {
    title: "Brief the plan first",
    body: "Every task starts as a written plan an agent can execute: scope, files, risks and what done looks like. Problems get cut down to agent-sized pieces before any code is written.",
  },
  {
    title: "Gate the risky steps",
    body: "Guidance rules say what an agent may touch. Migrations, infrastructure and anything that leaves the machine wait for an explicit approval.",
  },
  {
    title: "Verify against reality",
    body: "Agent output is checked against the code, raw logs and real data, not against its own summary. That's how security and architecture defects get caught before deploy.",
  },
  {
    title: "Own it in production",
    body: "Deploy through CI/CD, watch CloudWatch, and stay on the incident until the root cause is fixed.",
  },
] as const;

export const education = [
  { degree: "BSc in Information Technology", school: "The British College, Kathmandu", year: "2021" },
  { degree: "Higher Secondary Education (HSEB)", school: "SOS Hermann Gmeiner Secondary School", year: "2017" },
  { degree: "School Leaving Certificate (SLC)", school: "SOS Hermann Gmeiner Secondary School", year: "2014" },
] as const;

export const navItems = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "approach", label: "Approach" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;
