import {
  SocialLink,
  Metric,
  Project,
  PillarItem,
  ShowcaseHighlight,
  SkillCategory,
  EducationEntry,
  ExperienceItem,
  AvailabilityInfo,
  TechnicalNote,
} from "@/types/portfolio";

const availabilityDetails: AvailabilityInfo = {
  badge: "Seeking 6-Mo Internship",
  roleType: "Software Engineering / Full-Stack / AI & ML Internship",
  duration: "6 months",
  startDate: "Immediate / Flexible",
  workMode: "Remote, Hybrid, or On-site (Colombo / Malabe)",
};

export const siteConfig = {
  name: "Ashwin Ketheeswaran",
  initials: "AK",
  portraitUrl: "/images/portrait.jpg",
  portraitVideoUrl: "/videos/ashwin-turn.mp4",
  handle: "@AshwinK-2004",
  handleUrl: "https://github.com/AshwinK-2004",
  githubUrl: "https://github.com/AshwinK-2004",
  linkedinUrl: "https://www.linkedin.com/in/ashwin-ketheeswaran-b33317208",
  greeting: "Hello, I'm",
  title: "AI & Full-Stack Developer | BSc (Hons) IT (AI Track)",
  headlineBanner: "AI Systems & Full-Stack Builder",
  editorialWordmark: "BUILD",
  tagline:
    "Building ML pipelines, reliable backends, and embedded systems as a BSc (Hons) IT student at SLIIT.",
  bio: "I study IT (AI) at SLIIT. I build machine learning pipelines, full-stack web apps, and embedded hardware.",
  location: "Colombo, Western Province, Sri Lanka",
  availability:
    "Seeking a 6-month Software Engineering, Full-Stack, or AI & ML Internship — Immediate / Flexible (Remote, Hybrid, or On-site in Colombo / Malabe)",
  availabilityDetails,
  statusBadge: "Seeking 6-Mo Internship",
  heroStatusPills: [
    "Colombo / Malabe, Sri Lanka",
    "SLIIT • Year 2 Sem 2 (Jan 2028)",
    "6-Mo SWE / Full-Stack / AI Intern",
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
    "Turning ML models, SQL databases, and ESP32 firmware into working systems.",
  duration: "3 Engineering Domains",
  fileLabel: "ashwin_architecture_notes.md",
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
      { name: "Python" },
      { name: "Java" },
      { name: "TypeScript" },
      { name: "JavaScript" },
      { name: "C++" },
      { name: "C#" },
      { name: "SQL" },
      { name: "PHP" },
      { name: "R" },
    ],
  },
  {
    category: "Web & Backend",
    icon: "server",
    skills: [
      { name: "Next.js" },
      { name: "React" },
      { name: "Node.js" },
      { name: "Tailwind CSS" },
      { name: "MySQL" },
      { name: "REST APIs" },
      { name: "Git" },
    ],
  },
  {
    category: "AI, Data & Hardware",
    icon: "cpu",
    skills: [
      { name: "Machine Learning" },
      { name: "Data Structures & OOP" },
      { name: "Data Analysis" },
      { name: "ESP32 / Arduino" },
    ],
  },
];

export const projects: Project[] = [
  {
    id: "proj-loadmate",
    slug: "loadmate",
    title: "LoadMate — Agricultural Cargo-Matching Backend",
    category: "Full-Stack",
    description:
      "A cargo-matching backend with smart vehicle scoring, dynamic pricing, safe MySQL booking locks, and voice/text input.",
    problem:
      "Agricultural shippers and transport operators needed a dependable backend to match variable cargo loads with suitable vehicles without double-booking under simultaneous requests or limiting input to single-language forms.",
    architectureHighlights: [
      "Engineered a heuristic vehicle-scoring pipeline evaluating payload compatibility, vehicle type, and route alignment to rank candidate matches.",
      "Built a rule-based dynamic pricing module generating structured transport cost estimates from cargo parameters and route conditions.",
      "Implemented concurrency-safe booking transactions with MySQL row-level locking to eliminate double-allocation race conditions.",
      "Added multilingual voice and text ingestion handlers so logistics requests can be submitted naturally across local languages.",
    ],
    outcome:
      "Delivered a transaction-safe Python and MySQL backend architecture handling cargo ingestion, deterministic vehicle ranking, and concurrent dispatch locking.",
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
    slug: "auto-spare-pro",
    title: "Auto Spare Pro — Spare-Parts Management System",
    category: "Full-Stack",
    description:
      "A spare-parts inventory and order app built on a clean EER database and structured CRUD workflows.",
    problem:
      "Fragmented spare-parts catalogs and manual order tracking lead to stock inconsistencies, duplicate records, and error-prone supplier and customer workflows.",
    architectureHighlights: [
      "Designed a normalized Enhanced Entity-Relationship (EER) MySQL schema enforcing relational integrity across inventory items, suppliers, categories, and orders.",
      "Structured modular Java OOP domain and persistence layers cleanly separating validation logic from SQL data access.",
      "Built multi-module CRUD workflows covering spare-part cataloging, stock quantity updates, order processing, and record lookup.",
      "Enforced foreign-key constraints and structured transaction flows to keep inventory counts accurate across operations.",
    ],
    outcome:
      "Shipped a modular Java and MySQL management system uniting normalized EER database design with structured end-to-end inventory and order workflows.",
    tags: ["Java", "SQL", "MySQL", "OOP", "System Design"],
    role: "Full-Stack Developer",
    year: "2025",
    githubUrl: "https://github.com/AshwinK-2004/AutoSparePro",
    featured: true,
    metrics: "Normalized EER relational architecture",
    previewLabel: "INVENTORY & EER PLATFORM",
    previewAccent: "zinc",
  },
  {
    id: "proj-shoppers-ml",
    slug: "online-shoppers-ml",
    title: "Online Shoppers Purchasing Intention ML",
    category: "AI / ML",
    description:
      "An ML pipeline that checks missing data, cleans skewed values with np.log1p, and predicts buyer intent.",
    problem:
      "Raw e-commerce session telemetry contains heavily right-skewed page-duration metrics, mixed categorical and numerical attributes, and noisy behavioral signals when predicting session conversion.",
    architectureHighlights: [
      "Conducted structured data-integrity checks and missing-value verification across behavioral, duration, and session-context features using Pandas.",
      "Applied np.log1p logarithmic transformations with NumPy to reduce heavy right-skewness across informational, administrative, and product-related duration distributions.",
      "Engineered clean numerical and encoded categorical feature pipelines prepared for supervised Scikit-Learn classification models.",
      "Evaluated trained classifiers across held-out validation splits to measure predictive discrimination on purchasing intention.",
    ],
    outcome:
      "Produced an end-to-end supervised ML classification workflow transforming skewed session data into validated purchase-intention predictions.",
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
    slug: "esp32-backlight",
    title: "ESP32 Ambient Monitor Backlighting",
    category: "Hardware",
    description:
      "Screen-synced RGB lighting built with an ESP32 chip, C++ firmware, LED strips, and Prismatik.",
    problem:
      "High-contrast monitor usage in low-light workspaces causes visual strain, while generic LED controllers lack responsive per-zone screen synchronization.",
    architectureHighlights: [
      "Developed custom C++ firmware for an ESP32-D0WD-V3 microcontroller using the Arduino ecosystem to control addressable RGB LED strips.",
      "Implemented high-speed serial packet ingestion synchronized with Prismatik desktop screen-capture zones.",
      "Mapped screen perimeter regions to physical LED coordinates for continuous, low-latency ambient color projection.",
      "Handled serial stream framing and stable idle fallback states so lighting remains flicker-free across desktop sessions.",
    ],
    outcome:
      "Created a low-latency ESP32 hardware-software bias lighting setup delivering real-time screen-matched RGB illumination.",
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

export const technicalNotes: TechnicalNote[] = [
  {
    id: "note-loadmate",
    slug: "loadmate-scoring-locking",
    title: "Heuristic Vehicle Scoring & MySQL Pessimistic Locking in LoadMate",
    category: "Full-Stack",
    date: "2025",
    readTime: "4 min read",
    summary:
      "How LoadMate ranks cargo matches and uses MySQL row locks to stop double-bookings.",
    takeaways: [
      "Weighted heuristic scoring evaluates payload fit, vehicle type, and route alignment without opaque black-box logic.",
      "Rule-based dynamic pricing produces transparent, reproducible transport estimates from cargo and route inputs.",
      "MySQL row-level locking (SELECT ... FOR UPDATE) inside transactions prevents race conditions on simultaneous dispatches.",
      "Multilingual voice and text ingestion lowers friction for local shippers beyond single-language forms.",
    ],
    body: [
      "Agricultural logistics matching breaks down quickly when two shippers request the same vehicle at the same moment or when matching logic relies on fragile manual lookups. In LoadMate, the backend isolates ranking, pricing, and reservation locking into distinct stages so every dispatch decision stays auditable.",
      "Candidate vehicles first pass through a heuristic scoring engine that weighs payload compatibility, vehicle category, and route alignment. Because the pricing engine is rule-based, transport cost estimates can be explained directly from the cargo parameters and route conditions rather than behaving like a black box.",
      "To make reservations safe under concurrency, booking writes execute inside MySQL transactions using row-level pessimistic locking (SELECT ... FOR UPDATE). Locking only the target row serializes conflicting claims cleanly while avoiding unnecessary table-wide contention, ensuring a vehicle cannot be double-allocated.",
    ],
    tags: ["Python", "MySQL", "REST APIs", "Concurrency"],
    relatedProjectSlug: "loadmate",
    accent: "emerald",
  },
  {
    id: "note-esp32",
    slug: "esp32-ambient-backlight",
    title: "Engineering a Real-Time ESP32-D0WD-V3 Screen-Sync Backlight",
    category: "Hardware",
    date: "2024",
    readTime: "3 min read",
    summary:
      "Sending screen colors from Prismatik over fast serial to custom C++ code on an ESP32.",
    takeaways: [
      "ESP32-D0WD-V3 firmware parses incoming Prismatik serial color frames continuously in C++ / Arduino.",
      "Screen perimeter capture regions map directly to physical addressable LED indices around the monitor frame.",
      "Structured serial framing and idle fallback states eliminate flicker between desktop capture updates.",
    ],
    body: [
      "Generic monitor LED strips rely on static presets or slow app polling, which disconnects ambient lighting from what is actually on screen. This build pairs Prismatik desktop screen capture with custom C++ firmware running on an ESP32-D0WD-V3 microcontroller.",
      "Prismatik samples perimeter screen zones and transmits compact color packets over a high-baud serial link. On the microcontroller side, the firmware validates frame boundaries before updating the addressable RGB strip so partial or noisy reads never flash incorrect colors.",
      "Explicit coordinate mapping ties each physical LED index to its corresponding edge zone on the display, while clean idle fallback logic keeps illumination steady when desktop capture pauses or the host sleeps.",
    ],
    tags: ["C++", "ESP32", "Arduino", "Prismatik"],
    relatedProjectSlug: "esp32-backlight",
    accent: "zinc",
  },
  {
    id: "note-log1p",
    slug: "shoppers-log1p-skewness",
    title: "Handling Right-Skewed Session Telemetry with np.log1p",
    category: "AI / ML",
    date: "2025",
    readTime: "3 min read",
    summary:
      "Why raw page-time data hurts ML models, and how Pandas plus np.log1p fix it.",
    takeaways: [
      "Page-duration metrics in e-commerce sessions cluster near zero with long tails from idle or deep-browsing tabs.",
      "np.log1p(x) compresses extreme right-skew safely without failing on zero-duration sessions.",
      "Pairing skewness correction with missing-value checks and encoded categoricals stabilizes Scikit-Learn evaluation.",
    ],
    body: [
      "In the Online Shoppers Purchasing Intention dataset, duration features for administrative, informational, and product-related pages are heavily right-skewed: many sessions record zero or brief visits, while outliers stretch orders of magnitude longer.",
      "Before training classifiers, Pandas integrity checks verify missing values and confirm clean feature types across numerical and session-context columns. Applying np.log1p with NumPy computes log(1 + x), safely compressing heavy positive tails while keeping zero-valued observations finite and well-behaved.",
      "Once transformed and combined with encoded categorical attributes, the feature pipeline feeds into supervised Scikit-Learn classifiers evaluated on held-out validation splits to measure predictive discrimination fairly.",
    ],
    tags: ["Python", "Scikit-Learn", "Pandas", "NumPy"],
    relatedProjectSlug: "online-shoppers-ml",
    accent: "amber",
  },
];

export const educationLedger: EducationEntry[] = [
  {
    id: "edu-sliit",
    initials: "SL",
    degree:
      "BSc (Hons) in Information Technology — Specialization in Artificial Intelligence",
    institution: "Sri Lanka Institute of Information Technology (SLIIT)",
    campus: "Malabe Campus",
    location: "Malabe, Colombo, Sri Lanka",
    period: "Year 2, Semester 2 • Expected Graduation: January 2028",
    standing: "Year 2, Semester 2",
    expectedGraduation: "January 2028",
    description:
      "I'm pursuing an Honours IT degree in AI at SLIIT Malabe Campus. I pair core CS classes with hands-on full-stack, ML, and hardware builds.",
    modules: [
      "Data Structures & Algorithms",
      "Database Management Systems (EER/SQL)",
      "Software Engineering",
      "Object-Oriented Programming",
      "Machine Learning",
    ],
    highlights: [
      "Data Structures & Algorithms",
      "Database Management Systems (EER/SQL)",
      "Software Engineering",
      "Object-Oriented Programming",
      "Machine Learning",
    ],
    activities: [
      "Microsoft Learn Student Ambassador (MLSA) applicant",
      "Novitech R&D — AI/ML & Data Analytics internships",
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
