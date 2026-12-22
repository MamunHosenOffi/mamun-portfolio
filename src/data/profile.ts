import { InterestArea, ProfileData } from "@/types";

export const profileData: ProfileData = {
  name: "[Your Name]",
  identity: "Future Technology Innovator",
  headline: "Exploring Ideas. Engineering Intelligence. Building Tomorrow.",
  description:
    "I'm a Computer Science and Engineering student passionate about Artificial Intelligence, AI Engineering, intelligent automation, Machine Learning research, and Data Science. I enjoy exploring emerging technologies and transforming ideas into meaningful solutions.",
  roles: [
    "AI Engineering Enthusiast",
    "Intelligent Systems Builder",
    "AI/ML Research Explorer",
    "Data Science & Automation",
  ],
  statusBadge: "Currently Exploring: Agentic AI & Intelligent Systems",
  location: "[Your City, Country]",
  socials: {
    github: "https://github.com/your-username",
    linkedin: "https://linkedin.com/in/your-profile",
    email: "your.email@example.com",
  },
  about: {
    intro:
      "I am a Computer Science and Engineering (CSE) undergraduate focused on bridging foundational systems engineering with modern Artificial Intelligence. [Edit this paragraph to introduce your personal background and core motivation.]",
    academicBackground:
      "Through my CSE coursework—spanning algorithms, data structures, software engineering, and mathematical foundations—I am building a rigorous engineering base for designing reliable, scalable software and intelligent applications.",
    journey:
      "My journey into technology started with curiosity about how software systems reason, automate repetitive work, and uncover structure in complex data. That curiosity evolved into hands-on exploration across Python, TypeScript, and modern AI tooling.",
    aiAndAutomation:
      "I am particularly energized by AI Engineering and AI Automation: turning capable models into dependable workflows, tool-using agents, and clean developer interfaces that solve real problems.",
    researchAndVision:
      "Long term, I aim to contribute to AI/ML research and intelligent systems engineering—building human-centered technology that is transparent, measurable, and genuinely useful.",
    highlights: [
      { label: "Discipline", value: "B.Sc. in Computer Science & Engineering" },
      { label: "Primary Focus", value: "AI Engineering, ML & Intelligent Systems" },
      { label: "Current Mode", value: "Learning, Experimenting & Building" },
      { label: "Availability", value: "[Edit: Open to Research / Internships]" },
    ],
  },
  exploring: [
    {
      id: "agentic-workflows",
      title: "AI Agent Development",
      focus: "Tool Use & Orchestration",
      description:
        "Designing structured multi-step agent loops with deterministic guardrails, tool calling, and evaluation harnesses.",
      tags: ["Agents", "Tool Calling", "Evaluation"],
    },
    {
      id: "ml-foundations",
      title: "Advanced Machine Learning",
      focus: "Representation & Generalization",
      description:
        "Studying optimization dynamics, neural architectures, and systematic experiment tracking.",
      tags: ["Deep Learning", "PyTorch", "Experiments"],
    },
    {
      id: "genai-apps",
      title: "Generative AI Applications",
      focus: "Retrieval & Structured Outputs",
      description:
        "Exploring RAG architectures, schema-constrained generation, and latency-aware inference patterns.",
      tags: ["LLMs", "RAG", "Structured JSON"],
    },
    {
      id: "intelligent-automation",
      title: "Intelligent Automation Workflows",
      focus: "API-First Systems",
      description:
        "Connecting APIs, event triggers, and reasoning steps to automate multi-system operational workflows.",
      tags: ["Workflows", "APIs", "Automation"],
    },
    {
      id: "data-science",
      title: "Data Science Methodologies",
      focus: "Statistical Rigor",
      description:
        "Practicing exploratory data analysis, hypothesis testing, and clear visual storytelling.",
      tags: ["Statistics", "EDA", "Visualization"],
    },
  ],
  footerStatement:
    "Curious by Nature. Driven by Innovation. Building with Intelligence.",
};

export const interestAreas: InterestArea[] = [
  {
    id: "ai-engineering",
    title: "AI Engineering",
    icon: "cpu",
    summary:
      "Architecting production-ready AI systems—combining model APIs, retrieval pipelines, evaluation, and clean software interfaces.",
    concepts: ["LLM Systems", "RAG Pipelines", "Prompt & Eval Engineering"],
  },
  {
    id: "ai-automation",
    title: "AI Automation",
    icon: "workflow",
    summary:
      "Designing autonomous and semi-autonomous workflows that connect reasoning models with APIs, data sources, and operational tools.",
    concepts: ["AI Agents", "Workflow Orchestration", "API Integration"],
  },
  {
    id: "ml-dl",
    title: "Machine Learning & Deep Learning",
    icon: "brain",
    summary:
      "Understanding how statistical learning and neural architectures extract patterns, generalize, and power intelligent decisions.",
    concepts: ["Neural Networks", "Supervised Learning", "Model Training"],
  },
  {
    id: "ai-ml-research",
    title: "AI/ML Research",
    icon: "flask",
    summary:
      "Reading papers, reproducing baselines, and investigating how reasoning, alignment, and agentic systems behave under constraints.",
    concepts: ["Literature Review", "Ablation Studies", "Technical Notes"],
  },
  {
    id: "data-science",
    title: "Data Science",
    icon: "bar-chart",
    summary:
      "Transforming raw datasets into clear insights through statistical analysis, feature engineering, and interpretable visualization.",
    concepts: ["Exploratory Analysis", "Statistical Modeling", "Data Storytelling"],
  },
];
