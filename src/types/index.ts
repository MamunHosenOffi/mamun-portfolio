export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
}

export interface ProfileData {
  name: string;
  identity: string;
  headline: string;
  description: string;
  avatarUrl?: string;
  roles: string[];
  statusBadge: string;
  location: string;
  socials: SocialLinks;
  about: {
    intro: string;
    academicBackground: string;
    journey: string;
    aiAndAutomation: string;
    researchAndVision: string;
    highlights: { label: string; value: string }[];
  };
  exploring: {
    id: string;
    title: string;
    focus: string;
    description: string;
    tags: string[];
  }[];
  footerStatement: string;
}

export interface InterestArea {
  id: string;
  title: string;
  icon: "cpu" | "workflow" | "brain" | "flask" | "bar-chart";
  summary: string;
  concepts: string[];
}

export interface SkillCategory {
  id: string;
  category: string;
  items: string[];
}

export type ProjectCategory =
  | "All"
  | "AI/ML"
  | "Automation"
  | "Data Science"
  | "Software Development";

export interface ProjectItem {
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  category: Exclude<ProjectCategory, "All">;
  technologies: string[];
  status: "Placeholder" | "In Progress" | "Completed" | "Research Prototype";
  githubUrl: string;
  liveUrl: string;
  highlights: string[];
  isPlaceholder?: boolean;
}

export interface ResearchItem {
  id: string;
  title: string;
  type: "Interest" | "Experiment" | "Technical Note" | "Publication";
  status: string;
  summary: string;
  tags: string[];
  venue?: string;
  paperUrl?: string;
  codeUrl?: string;
  relatedProjectSlug?: string;
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  period: string;
  status: string;
  coursework: string[];
  academicProjects: string[];
}

export type BlogCategory =
  | "All"
  | "AI Engineering"
  | "Machine Learning"
  | "AI Automation"
  | "Data Science"
  | "Programming"
  | "Research Insights"
  | "Software Engineering";

export interface BlogArticle {
  slug: string;
  title: string;
  category: Exclude<BlogCategory, "All">;
  publishedAt: string;
  readingTime: string;
  excerpt: string;
  content: string[];
  seo: {
    title: string;
    description: string;
  };
  isPlaceholder?: boolean;
}
