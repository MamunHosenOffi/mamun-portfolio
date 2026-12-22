import fs from "fs/promises";
import path from "path";
import { profileData, interestAreas } from "@/data/profile";
import { skillCategories } from "@/data/skills";
import { projectsData } from "@/data/projects";
import { researchItems, researchThemes } from "@/data/research";
import { educationData } from "@/data/education";
import { blogArticles } from "@/data/blog";
import type {
  BlogArticle,
  EducationEntry,
  InterestArea,
  ProfileData,
  ProjectItem,
  ResearchItem,
  SkillCategory,
} from "@/types";

export interface PortfolioBundle {
  profile: ProfileData;
  interests: InterestArea[];
  skills: SkillCategory[];
  projects: ProjectItem[];
  researchThemes: string[];
  researchItems: ResearchItem[];
  education: EducationEntry[];
  blog: BlogArticle[];
}

const STORE_PATH = path.join(process.cwd(), "data", "portfolio-store.json");

export function getDefaultPortfolioBundle(): PortfolioBundle {
  return {
    profile: profileData,
    interests: interestAreas,
    skills: skillCategories,
    projects: projectsData,
    researchThemes,
    researchItems,
    education: educationData,
    blog: blogArticles,
  };
}

export async function readPortfolioBundle(): Promise<PortfolioBundle> {
  try {
    const raw = await fs.readFile(STORE_PATH, "utf8");
    return JSON.parse(raw) as PortfolioBundle;
  } catch {
    return getDefaultPortfolioBundle();
  }
}

export async function writePortfolioBundle(bundle: PortfolioBundle): Promise<void> {
  await fs.mkdir(path.dirname(STORE_PATH), { recursive: true });
  await fs.writeFile(STORE_PATH, JSON.stringify(bundle, null, 2), "utf8");
}
