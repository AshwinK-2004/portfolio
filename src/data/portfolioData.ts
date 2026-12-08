import {
  SocialLink,
  Metric,
  Project,
  PillarItem,
  ShowcaseHighlight,
  SkillCategory,
  EducationEntry,
  ExperienceItem,
} from "@/types/portfolio";

export const siteConfig = {
  name: "YOUR NAME",
  initials: "YN",
  handle: "@yourhandle",
  handleUrl: "https://github.com/your-handle",
  greeting: "Hello, I'm",
  title: "Systems & Full-Stack Builder",
  headlineBanner: "SYSTEMS & FULL-STACK BUILDER",
  editorialWordmark: "BUILD",
  tagline:
    "Crafting resilient full-stack applications, applied AI pipelines, and tactile software interfaces designed to hold up at scale.",
  bio: "I am a software engineer focused on building fast full-stack products, applied AI workflows, and thoughtful interfaces. Currently exploring low-latency systems, developer tooling, and hardware-software prototypes.",
  location: "YOUR CITY, YOUR COUNTRY",
  availability: "Open to Software Engineering Roles & Collaborations",
  statusBadge: "Available for Work",
  heroStatusPills: [
    "Based in YOUR CITY",
    "Full-Stack + AI Systems",
    "Open to 2026 Roles",
  ],
  email: "your.email@yourdomain.com",
  calendarUrl: "https://cal.com/your-username",
  portfolioUrl: "https://your-portfolio-domain.example",
  resumeUrl: "/resume.pdf",
  dockMessage: "Let's build something impactful together",
  dockBadge: "New",
};

export const socialLinks: SocialLink[] = [
  {
    platform: "GitHub",
    url: "https://github.com/your-handle",
    label: "Visit GitHub profile",
    icon: "github",
  },
  {
    platform: "LinkedIn",
    url: "https://linkedin.com/in/your-handle",
    label: "Visit LinkedIn profile",
    icon: "linkedin",
  },
  {
    platform: "Email",
    url: "mailto:your.email@yourdomain.com",
    label: "Send an email",
    icon: "mail",
  },
  {
    platform: "Portfolio",
    url: "https://your-portfolio-domain.example",
    label: "Visit live portfolio",
    icon: "globe",
  },
];

export const keyMetrics: Metric[] = [
  {
    value: "10+",
    label: "Projects & Systems Built",
    description: "End-to-end apps, AI workflows, and prototypes",
  },
  {
    value: "15+",
    label: "Core Technologies & Tools",
    description: "TypeScript, Next.js, Python, Go, Cloud & Edge",
  },
];

export const spotlightPillars: PillarItem[] = [
  {
    id: "pillar-systems",
    title: "Resilient Architecture",
    summary:
      "Designing typed end-to-end APIs, streaming pipelines, and clean state models that stay fast under real load.",
    tools: ["Next.js", "TypeScript", "Go", "PostgreSQL"],
    highlightMetric: "Sub-50ms p95 API latency",
  },
  {
    id: "pillar-ai",
    title: "Applied AI Engineering",
    summary:
      "Building practical retrieval, evaluation, and multimodal tools with transparent citations and deterministic guardrails.",
    tools: ["Python", "FastAPI", "Vector DBs", "Eval Suites"],
    highlightMetric: "3.2x faster retrieval throughput",
  },
  {
    id: "pillar-craft",
    title: "Tactile Interface Craft",
    summary:
      "Pairing accessible semantic HTML with deliberate typography, crisp micro-interactions, and responsive precision.",
    tools: ["React 19", "Tailwind CSS", "Framer Motion", "WCAG AA"],
    highlightMetric: "Zero-rerender interactive surfaces",
  },
];

export const showcaseHighlight: ShowcaseHighlight = {
  badge: "Featured Reel • 2026",
  title: "Building through curiosity & code",
  description:
    "A curated walkthrough of recent architecture diagrams, live interactive UI prototypes, and real-time telemetry dashboards.",
  duration: "02:15 Interactive Overview",
  handle: "@yourhandle",
  handleUrl: "https://github.com/your-handle",
  stats: [
    { label: "Deployments", value: "40+" },
    { label: "Lighthouse", value: "99/100" },
    { label: "Open Source", value: "12 Repos" },
  ],
};

export const projects: Project[] = [
  {
    id: "proj-1",
    title: "YOUR PROJECT ONE — Cloud Telemetry Engine",
    category: "Full-Stack",
    description:
      "Distributed infrastructure dashboard featuring real-time WebSocket logs, automated canary rollout controls, and instant rollback triggers.",
    tags: ["Next.js", "TypeScript", "Go", "Docker", "PostgreSQL"],
    role: "Lead Builder",
    year: "2026",
    demoUrl: "https://demo.your-project-one.example",
    githubUrl: "https://github.com/your-handle/cloud-telemetry-engine",
    featured: true,
    metrics: "45% faster incident recovery",
    previewLabel: "LIVE TELEMETRY MATRIX",
    previewAccent: "emerald",
  },
  {
    id: "proj-2",
    title: "YOUR PROJECT TWO — Vector Knowledge Studio",
    category: "AI / ML",
    description:
      "Hybrid retrieval-augmented workspace indexing technical documentation with semantic re-ranking, inline source verification, and latency telemetry.",
    tags: ["Python", "FastAPI", "Qdrant", "React 19", "Tailwind"],
    role: "AI & Frontend Engineer",
    year: "2025",
    demoUrl: "https://demo.your-project-two.example",
    githubUrl: "https://github.com/your-handle/vector-knowledge-studio",
    featured: true,
    metrics: "3.2x faster semantic query speed",
    previewLabel: "RETRIEVAL PIPELINE",
    previewAccent: "amber",
  },
  {
    id: "proj-3",
    title: "YOUR PROJECT THREE — Collaborative Spec Canvas",
    category: "Full-Stack",
    description:
      "Multiplayer architecture whiteboard backed by CRDT synchronization, keyboard-first shortcuts, and instant SVG/Markdown spec exports.",
    tags: ["TypeScript", "Yjs CRDT", "WebSockets", "Canvas API", "Next.js"],
    role: "Full-Stack Developer",
    year: "2025",
    demoUrl: "https://demo.your-project-three.example",
    githubUrl: "https://github.com/your-handle/collaborative-spec-canvas",
    featured: false,
    metrics: "Sub-15ms peer sync latency",
    previewLabel: "MULTIPLAYER CRDT BOARD",
    previewAccent: "zinc",
  },
  {
    id: "proj-4",
    title: "YOUR PROJECT FOUR — Edge Sensor Node Hub",
    category: "Hardware",
    description:
      "Low-power microcontroller telemetry bridge streaming environmental sensor readings over MQTT to a live diagnostic companion web app.",
    tags: ["C++ / ESP32", "MQTT", "Node.js", "TypeScript", "WebSerial"],
    role: "Embedded & Web Builder",
    year: "2024",
    demoUrl: "https://demo.your-project-four.example",
    githubUrl: "https://github.com/your-handle/edge-sensor-hub",
    featured: false,
    metrics: "24/7 continuous telemetry uptime",
    previewLabel: "EMBEDDED TELEMETRY BRIDGE",
    previewAccent: "emerald",
  },
];

export const educationLedger: EducationEntry[] = [
  {
    id: "edu-1",
    initials: "YU",
    degree: "YOUR DEGREE — B.S. in Computer Science & Engineering",
    institution: "YOUR UNIVERSITY NAME",
    location: "YOUR CITY, COUNTRY",
    period: "Oct 2024 • Present",
    description:
      "Focusing on distributed systems, machine learning foundations, compilers, and human-computer interaction while leading student engineering workshops.",
    highlights: ["Distributed Systems", "Applied ML", "Systems Architecture"],
    credentials: [
      {
        id: "cred-1",
        title: "YOUR ACHIEVEMENT — Dean's Engineering Honors",
        issuer: "YOUR UNIVERSITY",
        date: "May 2025",
        credentialId: "HONOR-2025-014",
        summary:
          "Awarded for top academic standing across core systems engineering, algorithms, and software architecture coursework.",
        verifyUrl: "https://verify.your-credential.example/honor-2025",
        accent: "emerald",
      },
      {
        id: "cred-2",
        title: "YOUR CERTIFICATE — Cloud Architecture & DevOps",
        issuer: "YOUR ISSUER ORG",
        date: "Jan 2025",
        credentialId: "CERT-CLOUD-892",
        summary:
          "Hands-on certification covering containerized deployments, zero-downtime CI/CD pipelines, and observability.",
        verifyUrl: "https://verify.your-credential.example/cloud-892",
        accent: "amber",
      },
    ],
  },
  {
    id: "edu-2",
    initials: "HS",
    degree: "YOUR PREVIOUS PROGRAM — STEM & Computing Track",
    institution: "YOUR ACADEMY / COLLEGE",
    location: "YOUR CITY, COUNTRY",
    period: "Aug 2021 • Jun 2024",
    description:
      "Completed advanced mathematics, physics, and introductory software engineering projects; captained the robotics and hackathon team.",
    highlights: ["Algorithms", "Robotics Prototyping", "Hackathon Lead"],
    credentials: [
      {
        id: "cred-3",
        title: "YOUR AWARD — First Place National Hackathon",
        issuer: "YOUR HACKATHON ORG",
        date: "Nov 2023",
        credentialId: "HACK-2023-WIN",
        summary:
          "Built a real-time accessibility companion app in 36 hours selected as overall winner among 120+ student teams.",
        verifyUrl: "https://verify.your-credential.example/hack-2023",
        accent: "emerald",
      },
    ],
  },
];

export const experienceTimeline: ExperienceItem[] = [
  {
    id: "exp-1",
    initials: "YC",
    role: "YOUR ROLE — Software Engineering Intern / Builder",
    companyOrInstitution: "YOUR COMPANY OR LAB",
    location: "YOUR CITY / REMOTE",
    period: "May 2025 • Present",
    type: "Work",
    description: [
      "Engineered customer-facing Next.js dashboards and typed API endpoints reducing page load times by 38%.",
      "Automated end-to-end integration tests and preview environments across pull requests.",
    ],
    badges: ["Next.js", "TypeScript", "PostgreSQL", "Docker"],
  },
  {
    id: "exp-2",
    initials: "OS",
    role: "YOUR ROLE — Open Source & Community Maintainer",
    companyOrInstitution: "YOUR DEVELOPER COMMUNITY",
    location: "GLOBAL",
    period: "Jan 2024 • Present",
    type: "Community",
    description: [
      "Maintained modular UI primitives, documentation sites, and accessibility guides for student builders.",
      "Hosted bi-weekly build sessions covering full-stack architecture and AI engineering workflows.",
    ],
    badges: ["Open Source", "Design Systems", "Mentorship"],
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
    ],
  },
  {
    category: "Backend & Systems",
    icon: "server",
    skills: [
      { name: "Node.js / Fastify", level: "Advanced", highlight: true },
      { name: "Go (Golang)", level: "Proficient", highlight: true },
      { name: "Python / FastAPI", level: "Proficient" },
      { name: "PostgreSQL & Redis", level: "Advanced" },
    ],
  },
];
