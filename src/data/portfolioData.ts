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
  name: "Ashwin Ketheeswaran",
  initials: "AK",
  portraitUrl: "/images/portrait.jpg",
  handle: "@AshwinK-2004",
  handleUrl: "https://github.com/AshwinK-2004",
  githubUrl: "https://github.com/AshwinK-2004",
  linkedinUrl: "https://www.linkedin.com/in/ashwin-ketheeswaran-b33317208",
  greeting: "Hello, I'm",
  title:
    "AI & Full-Stack Software Developer | BSc (Hons) IT Undergraduate (AI Specialization)",
  headlineBanner: "AI SYSTEMS & FULL-STACK BUILDER",
  editorialWordmark: "BUILD",
  tagline:
    "AI & Full-Stack Software Developer pursuing a BSc (Hons) in IT (AI Specialization) at SLIIT — engineering ML pipelines, concurrency-safe backends, and embedded systems.",
  bio: "Undergraduate pursuing a BSc (Hons) in Information Technology at SLIIT, specializing in Artificial Intelligence. Focused on machine learning pipelines, scalable backend engineering, full-stack web applications, and embedded hardware systems.",
  location: "Colombo, Western Province, Sri Lanka",
  availability: "Open to Software & AI Engineering Opportunities",
  statusBadge: "Open to Opportunities",
  heroStatusPills: [
    "Colombo, Sri Lanka",
    "BSc (Hons) IT (AI) • SLIIT",
    "AI, Backend & Embedded",
  ],
  email: "ashwinkashwin11@gmail.com",
  dockMessage: "Let's build something impactful together",
  dockBadge: "Connect",
};

export const socialLinks: SocialLink[] = [
  {
    platform: "GitHub",
    url: "https://github.com/AshwinK-2004",
    label: "Visit Ashwin Ketheeswaran on GitHub",
    icon: "github",
  },
  {
    platform: "LinkedIn",
    url: "https://www.linkedin.com/in/ashwin-ketheeswaran-b33317208",
    label: "Connect with Ashwin Ketheeswaran on LinkedIn",
    icon: "linkedin",
  },
  {
    platform: "Email",
    url: "mailto:ashwinkashwin11@gmail.com",
    label: "Email Ashwin Ketheeswaran",
    icon: "mail",
  },
];

export const keyMetrics: Metric[] = [
  {
    value: "8+",
    label: "Core Languages & Frameworks",
    description: "Python, Java, TypeScript, C++, SQL, Next.js & React",
  },
  {
    value: "4+",
    label: "End-to-End Systems Built",
    description: "Logistics backends, ML pipelines & ESP32 firmware",
  },
];

export const spotlightPillars: PillarItem[] = [
  {
    id: "pillar-ai",
    title: "Artificial Intelligence & ML",
    summary:
      "Data preprocessing, predictive modeling, and applied AI workflows.",
    tools: ["Python", "Scikit-Learn", "Pandas", "NumPy"],
    highlightMetric: "Supervised ML Pipelines",
  },
  {
    id: "pillar-backend",
    title: "Backend & Full-Stack Engineering",
    summary:
      "Type-safe web apps, REST APIs, relational schemas, and concurrency-safe transactions.",
    tools: ["Next.js", "TypeScript", "Java", "MySQL", "REST APIs"],
    highlightMetric: "Concurrency-Safe APIs",
  },
  {
    id: "pillar-embedded",
    title: "Embedded & Hardware Systems",
    summary:
      "Microcontroller firmware (ESP32 / Arduino) and real-time hardware-software integration.",
    tools: ["C++", "ESP32", "Arduino", "Embedded I/O"],
    highlightMetric: "Real-Time Firmware",
  },
];

export const showcaseHighlight: ShowcaseHighlight = {
  badge: "Engineering Focus • SLIIT AI",
  title: "Building through curiosity & code",
  description:
    "Bridging supervised machine learning workflows, normalized relational backends, and real-time microcontroller firmware into dependable end-to-end systems.",
  duration: "3 Engineering Domains",
  fileLabel: "ASHWIN_ARCHITECTURE_NOTES.MD",
  handle: "@AshwinK-2004",
  handleUrl: "https://github.com/AshwinK-2004",
  stats: [
    { label: "Languages", value: "9" },
    { label: "Systems Built", value: "4+" },
    { label: "Track", value: "AI (Hons)" },
  ],
  chapters: [
    {
      id: "loadmate",
      tag: "Backend",
      title: "LoadMate Concurrency & Heuristic Matching",
      detail:
        "Combines heuristic vehicle scoring, rule-based dynamic pricing, and MySQL row-level locking with multilingual voice/text cargo ingestion.",
    },
    {
      id: "ml-pipeline",
      tag: "AI / ML",
      title: "Purchasing Intention Classification Pipeline",
      detail:
        "Applies missing-value verification, np.log1p skewness transformations, and structured feature engineering across e-commerce session data.",
    },
    {
      id: "esp32-sync",
      tag: "Hardware",
      title: "ESP32-D0WD-V3 Real-Time Bias Lighting",
      detail:
        "Streams live screen color zones from Prismatik over serial to custom C++ firmware driving addressable RGB LED strips.",
    },
  ],
};

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages",
    icon: "code",
    skills: [
      { name: "Python", highlight: true },
      { name: "Java", highlight: true },
      { name: "TypeScript", highlight: true },
      { name: "JavaScript" },
      { name: "C++", highlight: true },
      { name: "C#" },
      { name: "SQL", highlight: true },
      { name: "PHP" },
      { name: "R" },
    ],
  },
  {
    category: "Web & Backend",
    icon: "server",
    skills: [
      { name: "Next.js", highlight: true },
      { name: "React", highlight: true },
      { name: "Node.js" },
      { name: "Tailwind CSS" },
      { name: "MySQL", highlight: true },
      { name: "REST APIs", highlight: true },
      { name: "Git" },
    ],
  },
  {
    category: "AI, Data & Hardware",
    icon: "cpu",
    skills: [
      { name: "Machine Learning", highlight: true },
      { name: "Data Structures & OOP", highlight: true },
      { name: "Data Analysis" },
      { name: "ESP32 / Arduino", highlight: true },
    ],
  },
];

export const projects: Project[] = [
  {
    id: "proj-loadmate",
    title: "LoadMate — Agricultural Cargo-Matching Backend",
    category: "Full-Stack",
    description:
      "Backend logistics and load-matching engine featuring heuristic vehicle scoring, rule-based dynamic pricing, concurrency-safe MySQL row-level locking, and multilingual voice/text ingestion.",
    tags: ["Python", "MySQL", "REST APIs", "Heuristic Scoring"],
    role: "Backend & Systems Developer",
    year: "2025",
    githubUrl: "https://github.com/AshwinK-2004",
    featured: true,
    metrics: "MySQL row-level concurrency locking",
    previewLabel: "CARGO-MATCHING ENGINE",
    previewAccent: "emerald",
  },
  {
    id: "proj-autospare",
    title: "Auto Spare Pro — Spare-Parts Management System",
    category: "Full-Stack",
    description:
      "End-to-end vehicle spare-parts inventory and order management platform backed by normalized EER database architecture and structured multi-module CRUD workflows.",
    tags: ["Java", "SQL", "MySQL", "OOP", "System Design"],
    role: "Full-Stack Developer",
    year: "2025",
    githubUrl: "https://github.com/AshwinK-2004",
    featured: true,
    metrics: "Normalized EER relational architecture",
    previewLabel: "INVENTORY & EER PLATFORM",
    previewAccent: "zinc",
  },
  {
    id: "proj-shoppers-ml",
    title: "Online Shoppers Purchasing Intention ML",
    category: "AI / ML",
    description:
      "Supervised machine learning classification pipeline featuring missing-value verification, np.log1p skewness transformations, feature engineering, and model evaluation.",
    tags: ["Python", "Scikit-Learn", "Pandas", "NumPy"],
    role: "AI & ML Developer",
    year: "2025",
    githubUrl: "https://github.com/AshwinK-2004",
    featured: true,
    metrics: "np.log1p skewness & feature pipeline",
    previewLabel: "ML CLASSIFICATION PIPELINE",
    previewAccent: "amber",
  },
  {
    id: "proj-esp32-ambient",
    title: "ESP32 Ambient Monitor Backlighting",
    category: "Hardware",
    description:
      "Real-time screen-synchronized bias lighting system powered by an ESP32-D0WD-V3 microcontroller, addressable RGB LEDs, custom C++ firmware, and Prismatik integration.",
    tags: ["C++", "ESP32", "Arduino", "Embedded Systems"],
    role: "Embedded Systems Builder",
    year: "2024",
    githubUrl: "https://github.com/AshwinK-2004",
    featured: false,
    metrics: "Real-time Prismatik RGB sync",
    previewLabel: "ESP32-D0WD-V3 FIRMWARE",
    previewAccent: "emerald",
  },
];

export const educationLedger: EducationEntry[] = [
  {
    id: "edu-sliit",
    initials: "SL",
    degree:
      "BSc (Hons) in Information Technology — Specialization in Artificial Intelligence",
    institution: "Sri Lanka Institute of Information Technology (SLIIT)",
    location: "Colombo, Sri Lanka",
    period: "Oct 2025 – Oct 2029",
    description:
      "Coursework and hands-on engineering across Object-Oriented Programming, Data Structures & Algorithms, Relational Database Systems, Artificial Intelligence, and Machine Learning.",
    highlights: [
      "Artificial Intelligence",
      "Machine Learning",
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Relational Database Systems",
    ],
    credentials: [],
  },
];

export const experienceTimeline: ExperienceItem[] = [
  {
    id: "exp-independent",
    initials: "AK",
    role: "Independent Software & AI Developer",
    companyOrInstitution: "Project-Based Engineering & Systems Building",
    location: "Colombo, Western Province, Sri Lanka",
    period: "2024 – Present",
    type: "Work",
    description: [
      "Engineered LoadMate, a logistics cargo-matching backend in Python and MySQL with heuristic vehicle scoring, dynamic pricing, and row-level transaction locking.",
      "Built supervised machine learning pipelines in Python (Scikit-Learn, Pandas, NumPy) incorporating data cleaning, np.log1p skewness transformations, and model evaluation.",
      "Designed normalized EER relational database schemas for Java/MySQL applications and developed real-time C++ firmware on ESP32 microcontrollers.",
    ],
    badges: [
      "Python",
      "Java",
      "TypeScript",
      "Next.js",
      "MySQL",
      "Scikit-Learn",
      "ESP32 / C++",
    ],
  },
];
