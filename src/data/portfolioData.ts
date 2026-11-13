import { SocialLink, Metric, Project, SkillCategory, ExperienceItem } from "@/types/portfolio";

export const siteConfig = {
  name: "YOUR NAME",
  title: "Full-Stack Software Engineer & Creative Technologist",
  tagline: "Building scalable distributed systems and high-craft digital experiences with precision.",
  bio: "I am a software engineer focused on building robust full-stack applications, distributed architectures, and polished user interfaces. Passionate about system design, performance tuning, and turning complex workflows into seamless, tactile products.",
  location: "YOUR CITY, YOUR COUNTRY",
  availability: "Available for new roles & architectural consultations",
  statusBadge: "Available for Projects",
  email: "hello@yourdomain.com",
  calendarUrl: "https://cal.com/your-username",
  resumeUrl: "/resume.pdf",
};

export const socialLinks: SocialLink[] = [
  { platform: "GitHub", url: "https://github.com/your-handle", label: "Visit my GitHub", icon: "github" },
  { platform: "LinkedIn", url: "https://linkedin.com/in/your-handle", label: "Visit my LinkedIn", icon: "linkedin" },
  { platform: "Twitter", url: "https://x.com/your-handle", label: "Follow me on X", icon: "twitter" },
  { platform: "Email", url: "mailto:hello@yourdomain.com", label: "Send an email", icon: "mail" },
];

export const keyMetrics: Metric[] = [
  { value: "4+", label: "Years Experience", description: "Designing & shipping full-stack systems" },
  { value: "25+", label: "Projects Delivered", description: "Production web applications & APIs" },
  { value: "99.9%", label: "Uptime Reliability", description: "Target SLA across deployed microservices" },
  { value: "100%", label: "Code Craft", description: "Strong test coverage & clean architecture" },
];

export const philosophyQuote = {
  prefix: "Engineering excellence is where",
  highlightA: "rigorous systems thinking",
  midfix: "converges with",
  highlightB: "thoughtful human experience.",
  author: siteConfig.name,
};

export const projects: Project[] = [
  {
    id: "proj-1",
    title: "Apex Cloud Orchestrator",
    description: "Distributed infrastructure dashboard with real-time telemetry, automated Canary deployments, and incident rollbacks.",
    tags: ["Next.js", "TypeScript", "Go", "Docker", "WebSockets", "Tailwind"],
    role: "Lead Architect",
    year: "2026",
    demoUrl: "https://demo.apex-orchestrator.example",
    githubUrl: "https://github.com/your-handle/apex-orchestrator",
    featured: true,
    metrics: "45% reduction in incident MTTR",
  },
  {
    id: "proj-2",
    title: "Aura Commerce Core",
    description: "High-performance headless e-commerce engine with sub-50ms catalog searches and localized currency hedging.",
    tags: ["React 19", "Next.js", "PostgreSQL", "Redis", "Stripe API", "GraphQL"],
    role: "Full-Stack Engineer",
    year: "2025",
    demoUrl: "https://demo.aura-commerce.example",
    githubUrl: "https://github.com/your-handle/aura-commerce",
    featured: true,
    metrics: "Sub-50ms P99 search response",
  },
  {
    id: "proj-3",
    title: "Synapse Vector Intelligence",
    description: "Retrieval-augmented generation (RAG) pipeline for enterprise documents with semantic re-ranking and citation traceability.",
    tags: ["Python", "FastAPI", "Qdrant", "Next.js", "Tailwind", "Framer Motion"],
    role: "ML Engineer & Frontend",
    year: "2025",
    demoUrl: "https://demo.synapse-rag.example",
    githubUrl: "https://github.com/your-handle/synapse-rag",
    featured: true,
    metrics: "3.2x faster query throughput",
  },
  {
    id: "proj-4",
    title: "Prism Real-Time Canvas",
    description: "Collaborative whiteboard and diagramming tool built on WebRTC and CRDT conflict-free replicated data types.",
    tags: ["TypeScript", "Canvas API", "CRDT (Yjs)", "WebSockets", "Next.js"],
    role: "Frontend Engineer",
    year: "2024",
    demoUrl: "https://demo.prism-canvas.example",
    githubUrl: "https://github.com/your-handle/prism-canvas",
    featured: false,
    metrics: "Real-time sync under 15ms latency",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Frontend & Interfaces",
    icon: "layout",
    skills: [
      { name: "TypeScript", level: "Advanced", highlight: true },
      { name: "React 19 / Next.js", level: "Advanced", highlight: true },
      { name: "Tailwind CSS", level: "Advanced", highlight: true },
      { name: "Framer Motion", level: "Advanced", highlight: true },
      { name: "State Machines (XState / Zustand)", level: "Proficient" },
      { name: "Web Accessibility (WCAG 2.2 AA)", level: "Advanced" },
    ],
  },
  {
    category: "Backend & Systems",
    icon: "server",
    skills: [
      { name: "Node.js / Express / Fastify", level: "Advanced", highlight: true },
      { name: "Go (Golang)", level: "Proficient", highlight: true },
      { name: "Python / FastAPI", level: "Proficient" },
      { name: "REST & GraphQL APIs", level: "Advanced" },
      { name: "gRPC & Protocol Buffers", level: "Proficient" },
      { name: "Event-Driven Microservices", level: "Proficient" },
    ],
  },
  {
    category: "Databases & Cloud",
    icon: "database",
    skills: [
      { name: "PostgreSQL & Prisma / Drizzle", level: "Advanced", highlight: true },
      { name: "Redis Caching & Pub/Sub", level: "Advanced" },
      { name: "Docker & Container Orchestration", level: "Proficient", highlight: true },
      { name: "AWS / Google Cloud Platform", level: "Proficient" },
      { name: "CI/CD (GitHub Actions)", level: "Advanced" },
      { name: "Vector DBs (Qdrant / Pinecone)", level: "Familiar" },
    ],
  },
  {
    category: "Practices & Tooling",
    icon: "cpu",
    skills: [
      { name: "System Design & Architecture", level: "Advanced", highlight: true },
      { name: "Performance Optimization & Profiling", level: "Advanced" },
      { name: "Automated Testing (Playwright / Jest)", level: "Advanced" },
      { name: "Git Workflow & Branching Models", level: "Advanced" },
      { name: "API Security & OAuth 2.0", level: "Proficient" },
    ],
  },
];

export const experienceTimeline: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Senior Software Engineer",
    companyOrInstitution: "INNOVATION LABS / YOUR COMPANY",
    location: "YOUR CITY (OR REMOTE)",
    period: "2024 — PRESENT",
    type: "Work",
    description: [
      "Architected and deployed enterprise-grade micro-frontends serving 250k+ monthly active users.",
      "Spearheaded database query optimization reducing p95 latency by 42%.",
      "Mentored junior and mid-level developers in TypeScript best practices, testing strategies, and clean architecture.",
    ],
    badges: ["Next.js", "TypeScript", "Go", "Docker", "PostgreSQL"],
  },
  {
    id: "exp-2",
    role: "Full-Stack Software Engineer",
    companyOrInstitution: "TECH VENTURES INC / PREVIOUS CO",
    location: "YOUR CITY",
    period: "2022 — 2024",
    type: "Work",
    description: [
      "Engineered real-time financial tracking dashboard with live charting and WebSocket streaming.",
      "Designed resilient authentication and RBAC authorization pipelines.",
      "Introduced end-to-end integration test suites with Playwright, elevating deployment confidence to 99.8%.",
    ],
    badges: ["React", "Node.js", "Redis", "Tailwind CSS", "AWS"],
  },
  {
    id: "exp-3",
    role: "B.Sc. in Computer Science & Engineering",
    companyOrInstitution: "YOUR UNIVERSITY / INSTITUTION",
    location: "YOUR CITY, COUNTRY",
    period: "2018 — 2022",
    type: "Education",
    description: [
      "Graduated with First Class Honors / Magna Cum Laude.",
      "Specialized in Distributed Computing, Data Structures & Algorithms, and Computer Networks.",
      "Published undergraduate capstone thesis on low-latency data replication over peer networks.",
    ],
    badges: ["Computer Science", "Algorithms", "Distributed Systems", "Dean's List"],
  },
  {
    id: "exp-4",
    role: "Community Lead & Open Source Contributor",
    companyOrInstitution: "DEV COMMUNITY & OPEN SOURCE",
    location: "GLOBAL",
    period: "2021 — PRESENT",
    type: "Community",
    description: [
      "Organized technical workshops on modern React patterns, web performance, and developer tooling.",
      "Active contributor to open-source UI libraries, developer toolkits, and accessibility audits.",
    ],
    badges: ["Open Source", "Mentorship", "Public Speaking"],
  },
];
