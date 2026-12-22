import { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    category: "Programming",
    items: ["Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    id: "ai-ml",
    category: "AI & Machine Learning",
    items: [
      "Machine Learning",
      "Deep Learning",
      "Neural Networks",
      "Generative AI",
      "Large Language Models",
    ],
  },
  {
    id: "ai-automation",
    category: "AI Automation",
    items: ["Workflow Automation", "AI Agents", "API Integration"],
  },
  {
    id: "data-science",
    category: "Data Science",
    items: ["Data Analysis", "Data Visualization", "Statistical Analysis"],
  },
  {
    id: "tools",
    category: "Tools & Development",
    items: ["Git", "GitHub", "VS Code", "Jupyter Notebook"],
  },
];
