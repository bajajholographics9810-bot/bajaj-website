const services = [
    {
      code: "01",
      title: "Custom Software",
      text: "Enterprise platforms, internal tools and SaaS products built around how your business actually works.",
      points: [
        "Architecture & design",
        "Scalable backends",
        "Ongoing maintenance",
      ],
    },
    {
      code: "02",
      title: "Web Applications",
      text: "Fast, secure, responsive web apps with real-time features, dashboards and role-based access.",
      points: ["React / Next.js", "Real-time data", "SEO-ready"],
    },
    {
      code: "03",
      title: "Mobile Apps",
      text: "Native-feel iOS and Android apps from a single codebase, with offline support and push notifications.",
      points: ["Flutter & React Native", "Store publishing", "Analytics"],
    },
    {
      code: "04",
      title: "AI & Automation",
      text: "LLM assistants, document intelligence, chatbots and workflow automation that save hours every week.",
      points: ["RAG & chatbots", "Custom models", "Process automation"],
    },
    {
      code: "05",
      title: "Cloud & DevOps",
      text: "Secure cloud infrastructure, CI/CD pipelines and monitoring so your releases are boring in the best way.",
      points: ["AWS / GCP", "Kubernetes", "24/7 monitoring"],
    },
    {
      code: "06",
      title: "UI / UX Design",
      text: "Research-led product design, clickable prototypes and design systems that keep your product consistent.",
      points: ["User research", "Figma prototypes", "Design systems"],
    },
  ],
  projects = [
    {
      id: 1,
      category: "AI",
      title: "Document Intelligence Platform",
      client: "Legal-tech · Fintech",
      summary:
        "An LLM-powered system that reads contracts, extracts clauses and flags risks.",
      result: "Review time reduced by 70%",
      stack: ["Python", "OpenAI", "PostgreSQL"],
      gradient: "linear-gradient(135deg, #1d4ed8 0%, #22d3ee 100%)",
    },
    {
      id: 2,
      category: "Web",
      title: "Multi-tenant SaaS Dashboard",
      client: "B2B Analytics",
      summary:
        "Real-time analytics for sales teams with role-based access and custom reports.",
      result: "Dashboard load under 1.2s",
      stack: ["React", "Node.js", "Redis"],
      gradient: "linear-gradient(135deg, #0b2a6f 0%, #3b82f6 100%)",
    },
    {
      id: 3,
      category: "Mobile",
      title: "Field Service Mobile App",
      client: "Logistics",
      summary:
        "Offline-first app for technicians with job tracking, photo proof and invoicing.",
      result: "Ran on 800+ devices",
      stack: ["Flutter", "Firebase", "Maps API"],
      gradient: "linear-gradient(135deg, #f97316 0%, #facc15 100%)",
    },
    {
      id: 4,
      category: "Cloud",
      title: "Cloud Migration & DevOps",
      client: "E-commerce",
      summary:
        "Moved a monolith to containers with automated pipelines and zero-downtime deploys.",
      result: "Infra cost down 38%",
      stack: ["AWS", "Kubernetes", "Terraform"],
      gradient: "linear-gradient(135deg, #0f766e 0%, #22d3ee 100%)",
    },
    {
      id: 5,
      category: "AI",
      title: "Customer Support Copilot",
      client: "Telecom",
      summary:
        "A retrieval-based assistant that answers support tickets using internal knowledge.",
      result: "62% tickets auto-resolved",
      stack: ["LangChain", "Pinecone", "Next.js"],
      gradient: "linear-gradient(135deg, #312e81 0%, #a855f7 100%)",
    },
    {
      id: 6,
      category: "Web",
      title: "Healthcare Booking Portal",
      client: "Healthcare",
      summary:
        "Online appointments, secure records access and automated reminders for clinics.",
      result: "3x more online bookings",
      stack: ["Next.js", "Prisma", "Stripe"],
      gradient: "linear-gradient(135deg, #0e7490 0%, #1e3a8a 100%)",
    },
  ],
  steps = [
    {
      n: "01",
      title: "Discover",
      text: "We map your goals, users and constraints, then agree on a scope and a realistic timeline.",
    },
    {
      n: "02",
      title: "Design",
      text: "Wireframes and interactive prototypes. You approve the direction before a single line of code.",
    },
    {
      n: "03",
      title: "Build",
      text: "Two-week sprints, working demos and automated tests. You see progress every week.",
    },
    {
      n: "04",
      title: "Launch",
      text: "Secure deployment, performance tuning and team training. Then we stay on for support.",
    },
  ];
const serviceCopy = [
  "Manage orders, approvals and reporting in a platform built around your team’s workflow.",
  "Give customers and staff secure access to live dashboards, data and self-service portals.",
  "Build iOS and Android apps that keep field teams working even when the network drops.",
  "Extract contract terms, route support tickets and automate repetitive tasks with AI.",
  "Move applications to the cloud, automate releases and monitor systems around the clock.",
  "Test ideas with users, refine prototypes and build a consistent design system.",
];
const phases = [
  [
    "M21 21L16 16M18 10A8 8 0 1 1 2 10A8 8 0 0 1 18 10M7 12L10 9L12 10L14 7",
    "Scope and timeline",
  ],
  [
    "M13 3H4Q2 3 2 5V20Q2 22 4 22H19Q21 22 21 20V12M19 2L22 5L12 15L8 16L9 12ZM16 5L19 8",
    "Interactive prototype",
  ],
  ["M7 6L1 12L7 18M17 6L23 12L17 18M14 3L10 21", "Tested software"],
  [
    "M8 14L5 11L10 6Q15 1 22 2Q23 9 18 14L13 19L10 16ZM6 10H2L5 6L10 6M14 18V22L18 19V14M6 16L2 21L8 19M17 8A2 2 0 1 1 13 8A2 2 0 0 1 17 8",
    "Launch and support",
  ],
];

const examples = [
  ["Project roadmap", ["Discovery", "Prototyping", "Development", "Release"]],
  ["Prototype review", ["Sign in", "Dashboard", "Reports"]],
  ["Sprint board", ["Ready", "In progress", "In review"]],
  [
    "Release checklist",
    ["Automated tests", "Production deployment", "Monitoring", "Team handover"],
  ],
];
const results = [
  ["70%", "less review time"],
  ["<1.2s", "dashboard load time"],
  ["800+", "devices in use"],
  ["38%", "lower infrastructure costs"],
  ["62%", "of tickets resolved automatically"],
  ["3×", "as many online bookings"],
];
const approaches = [
  "For each contract, the system identifies key clauses and flags potential risks so reviewers can start with the passages that need attention.",
  "Sales teams can filter live reports by role. Each organisation has a separate view of its data within the same platform.",
  "Technicians can record job details, attach photos and prepare invoices even when the connection drops.",
  "The team moved the storefront from a single application to containers and automated releases to keep the store online during deployments.",
  "The assistant retrieves relevant passages from the internal knowledge base before drafting answers to customer questions.",
  "Patients can choose an appointment online. The portal sends reminders and gives clinic staff secure access to records.",
];

const profiles = {
  Facebook: "",
  Instagram: "https://www.instagram.com/bajajinfocom?lqvp=NzExdGVzbG9xZXBy",
  WhatsApp: "https://wa.me/919667134561",
  LinkedIn: "",
  YouTube: "",
};

const tech = [
  [0, "tech/react.svg", "React", "Web interfaces"],
  [0, "tech/nextjs.svg", "Next.js", "Full-stack web apps"],
  [0, "tech/typescript.svg", "TypeScript", "Type-safe development"],
  [0, "tech/tailwindcss.svg", "Tailwind CSS", "Interface styling"],
  [1, "tech/nodejs.svg", "Node.js", "JavaScript runtime"],
  [1, "tech/express.svg", "Express.js", "Web APIs"],
  [1, "tech/php.svg", "PHP", "Server-side scripting"],
  [1, "tech/laravel.svg", "Laravel", "PHP framework"],
  [2, "tech/mysql.svg", "MySQL", "Relational data"],
  [2, "tech/mongodb.svg", "MongoDB", "Document storage"],
  [2, "tech/postgresql.svg", "PostgreSQL", "Relational data"],
  [2, "tech/redis.svg", "Redis", "In-memory storage"],
  [3, "tech/amazonwebservices.svg", "AWS", "Cloud infrastructure"],
  [3, "tech/azure.svg", "Azure", "Cloud services"],
  [3, "tech/googlecloud.svg", "Google Cloud", "Cloud computing"],
  [3, "tech/digitalocean.svg", "DigitalOcean", "Application hosting"],
  [4, "tech/github.svg", "GitHub", "Code collaboration"],
  [4, "tech/git.svg", "Git", "Version tracking"],
  [4, "tech/gitlab.svg", "GitLab", "Source control and CI"],
  [4, "tech/bitbucket.svg", "Bitbucket", "Git repositories"],
];
export {
  services,
  projects,
  steps,
  serviceCopy,
  phases,
  examples,
  results,
  approaches,
  profiles,
  tech,
};
