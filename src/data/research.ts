import { ResearchItem } from "@/types";

export const researchThemes: string[] = [
  "Agentic AI",
  "Large Language Models",
  "Intelligent Automation",
  "Deep Learning",
  "AI-Powered Decision Systems",
  "Data-Driven Intelligence",
];

export const researchItems: ResearchItem[] = [
  {
    id: "res-1",
    title: "Structured Reasoning & Tool-Use Reliability in Agentic AI",
    type: "Interest",
    status: "Active Exploration",
    summary:
      "Investigating how constrained schemas, verification steps, and deterministic fallbacks reduce failure modes in multi-step LLM agents.",
    tags: ["Agentic AI", "Tool Calling", "Reliability"],
    relatedProjectSlug: "placeholder-agentic-research-assistant",
  },
  {
    id: "res-2",
    title: "Evaluating Small vs. Frontier Models on Domain Workflows",
    type: "Experiment",
    status: "Placeholder Note",
    summary:
      "[Placeholder] Comparative benchmark template for measuring latency, cost, and accuracy trade-offs across model sizes on structured tasks.",
    tags: ["Large Language Models", "Evaluation", "Benchmarks"],
  },
  {
    id: "res-3",
    title: "Notes on Human-in-the-Loop Decision Support Systems",
    type: "Technical Note",
    status: "Drafting",
    summary:
      "Synthesizing design principles for AI-powered decision systems where uncertainty estimates and audit trails remain visible to human operators.",
    tags: ["Decision Systems", "Data-Driven Intelligence", "Safety"],
  },
  {
    id: "res-4",
    title: "Publications & Formal Research Outputs",
    type: "Publication",
    status: "None Published Yet",
    summary:
      "No peer-reviewed publications yet. This slot is reserved for future preprints, conference papers, or undergraduate thesis outputs.",
    tags: ["Thesis", "Preprints"],
  },
];
