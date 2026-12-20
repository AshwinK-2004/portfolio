export interface SocialLink {
  platform: string;
  url: string;
  label: string;
  icon: "github" | "linkedin" | "mail";
}

export interface Metric {
  value: string;
  label: string;
  description?: string;
}

export type ProjectCategory = "Full-Stack" | "AI / ML" | "Hardware";

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  description: string;
  problem: string;
  architectureHighlights: string[];
  outcome: string;
  tags: string[];
  role: string;
  year: string;
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
  metrics?: string;
  previewLabel: string;
  previewAccent: "emerald" | "amber" | "zinc";
}

export interface PillarItem {
  id: string;
  title: string;
  summary: string;
  tools: string[];
  highlightMetric: string;
}

export interface ShowcaseChapter {
  id: string;
  tag: string;
  title: string;
  detail: string;
}

export interface ShowcaseHighlight {
  badge: string;
  title: string;
  description: string;
  duration: string;
  fileLabel: string;
  handle: string;
  handleUrl: string;
  stats: Array<{ label: string; value: string }>;
  chapters: ShowcaseChapter[];
}

export interface AvailabilityInfo {
  badge: string;
  roleType: string;
  duration: string;
  startDate: string;
  workMode: string;
}

export interface SkillCategory {
  category: string;
  icon: "code" | "server" | "cpu";
  skills: Array<{
    name: string;
    level?: "Advanced" | "Proficient" | "Familiar";
  }>;
}

export interface CredentialPreview {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  summary: string;
  verifyUrl?: string;
  accent: "emerald" | "amber";
}

export interface EducationEntry {
  id: string;
  initials: string;
  degree: string;
  institution: string;
  campus?: string;
  location: string;
  period: string;
  standing?: string;
  expectedGraduation?: string;
  gpa?: string;
  description: string;
  modules?: string[];
  highlights: string[];
  activities?: string[];
  credentials: CredentialPreview[];
}

export interface TechnicalNote {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  date: string;
  readTime: string;
  summary: string;
  takeaways: string[];
  body: string[];
  tags: string[];
  relatedProjectSlug?: string;
  accent: "emerald" | "amber" | "zinc";
}

export interface ExperienceItem {
  id: string;
  initials: string;
  role: string;
  companyOrInstitution: string;
  location: string;
  period: string;
  type: "Work" | "Education" | "Community";
  description: string[];
  badges: string[];
}
