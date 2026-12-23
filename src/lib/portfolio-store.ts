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
const REDIS_KEY = "portfolio:bundle:v1";

function getRedisConfig(): { url: string; token: string } | null {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  return { url: url.replace(/\/$/, ""), token };
}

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

async function readLocalBundle(): Promise<PortfolioBundle> {
  try {
    const raw = await fs.readFile(STORE_PATH, "utf8");
    return JSON.parse(raw) as PortfolioBundle;
  } catch {
    return getDefaultPortfolioBundle();
  }
}

export async function readPortfolioBundle(): Promise<PortfolioBundle> {
  const redis = getRedisConfig();
  if (redis) {
    try {
      const res = await fetch(`${redis.url}/get/${REDIS_KEY}`, {
        headers: { Authorization: `Bearer ${redis.token}` },
        cache: "no-store",
      });
      if (res.ok) {
        const data = (await res.json()) as { result?: string | null };
        if (data.result) {
          return JSON.parse(data.result) as PortfolioBundle;
        }
      }
    } catch {
      // Fall through to local JSON / defaults if Redis is empty or unreachable
    }
  }
  return readLocalBundle();
}

export async function writePortfolioBundle(bundle: PortfolioBundle): Promise<void> {
  const redis = getRedisConfig();
  if (redis) {
    const res = await fetch(`${redis.url}/set/${REDIS_KEY}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${redis.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(bundle),
    });
    if (!res.ok) {
      throw new Error("Failed to save portfolio data to Redis.");
    }
    return;
  }

  if (process.env.VERCEL === "1") {
    throw new Error(
      "Live saving on Vercel requires Upstash Redis connected in Storage."
    );
  }

  await fs.mkdir(path.dirname(STORE_PATH), { recursive: true });
  await fs.writeFile(STORE_PATH, JSON.stringify(bundle, null, 2), "utf8");
}