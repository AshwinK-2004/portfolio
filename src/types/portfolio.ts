export interface SocialLink {
  platform: string;
  url: string;
  label: string;
  icon: string;
}

export interface Metric {
  value: string;
  label: string;
  description?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription?: string;
  tags: string[];
  role: string;
  year: string;
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
  metrics?: string;
}

export interface SkillCategory {
  category: string;
  icon: string;
  skills: Array<{
    name: string;
    level: "Advanced" | "Proficient" | "Familiar";
    highlight?: boolean;
  }>;
}

export interface ExperienceItem {
  id: string;
  role: string;
  companyOrInstitution: string;
  location: string;
  period: string;
  type: "Work" | "Education" | "Community";
  description: string[];
  badges: string[];
}
