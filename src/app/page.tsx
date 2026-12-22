import React from "react";
import { readPortfolioBundle } from "@/lib/portfolio-store";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { InterestsSection } from "@/components/sections/InterestsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { ExploringSection } from "@/components/sections/ExploringSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const bundle = await readPortfolioBundle();

  return (
    <>
      <HeroSection profileData={bundle.profile} />
      <AboutSection profileData={bundle.profile} />
      <InterestsSection interestAreas={bundle.interests} />
      <SkillsSection skillCategories={bundle.skills} />
      <ProjectsSection projectsData={bundle.projects} />
      <ResearchSection
        researchItems={bundle.researchItems}
        researchThemes={bundle.researchThemes}
      />
      <ExploringSection profileData={bundle.profile} />
      <EducationSection educationData={bundle.education} />
      <BlogSection blogArticles={bundle.blog} />
      <ContactSection profileData={bundle.profile} />
    </>
  );
}
