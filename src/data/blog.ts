import { BlogArticle } from "@/types";

export const blogArticles: BlogArticle[] = [
  {
    slug: "designing-reliable-ai-agent-workflows",
    title: "[Placeholder] Designing Reliable AI Agent Workflows from First Principles",
    category: "AI Engineering",
    publishedAt: "[YYYY-MM-DD]",
    readingTime: "5 min read",
    excerpt:
      "Why dependable AI engineering depends less on prompt tricks and more on clear state machines, typed schemas, and observable failure recovery.",
    content: [
      "This is a clearly labeled placeholder article. Replace it with your own technical notes, experiments, and engineering reflections.",
      "Modern AI Engineering sits at the intersection of probabilistic model outputs and deterministic software systems. When building tool-using agents, the primary challenge is rarely generating fluent text—it is ensuring predictable state transitions.",
      "A practical starting pattern is separating planning from execution: validate every tool argument against a strict schema, log intermediate observations, and surface clear fallback states whenever an external call fails.",
    ],
    seo: {
      title: "Designing Reliable AI Agent Workflows | Knowledge Hub",
      description:
        "Notes on building reliable AI engineering workflows with typed schemas and deterministic guardrails.",
    },
    isPlaceholder: true,
  },
  {
    slug: "from-eda-to-interpretable-ml-baselines",
    title: "[Placeholder] From Exploratory Data Analysis to Interpretable ML Baselines",
    category: "Data Science",
    publishedAt: "[YYYY-MM-DD]",
    readingTime: "4 min read",
    excerpt:
      "A structured checklist for inspecting distributions, preventing data leakage, and establishing honest baselines before reaching for complex models.",
    content: [
      "This is a clearly labeled placeholder article. Update the content array or connect an MDX pipeline as your Knowledge Hub grows.",
      "Strong data science work begins with skepticism toward your own dataset. Checking missingness patterns, target leakage, and class balance often explains more variance than hyperparameter tuning.",
      "Starting with a simple, interpretable baseline gives you a concrete benchmark to measure whether deeper architectures genuinely improve generalization.",
    ],
    seo: {
      title: "From EDA to Interpretable ML Baselines | Knowledge Hub",
      description:
        "Practical methodology for exploratory data analysis and baseline modeling in Data Science.",
    },
    isPlaceholder: true,
  },
  {
    slug: "lessons-from-automating-developer-workflows",
    title: "[Placeholder] Notes on Intelligent Automation & API-First Thinking",
    category: "AI Automation",
    publishedAt: "[YYYY-MM-DD]",
    readingTime: "4 min read",
    excerpt:
      "How combining lightweight LLM classification with clean REST/webhook integrations eliminates brittle manual handoffs.",
    content: [
      "This is a clearly labeled placeholder article ready for your real automation write-ups.",
      "Effective AI automation targets narrow, high-friction steps—such as triage, structured extraction, or summarization—while keeping deterministic code in charge of side effects and persistence.",
    ],
    seo: {
      title: "Intelligent Automation & API-First Thinking | Knowledge Hub",
      description:
        "Reflections on combining LLM reasoning with deterministic APIs for workflow automation.",
    },
    isPlaceholder: true,
  },
];
