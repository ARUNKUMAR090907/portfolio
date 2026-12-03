export interface SkillItem {
  name: string;
  category: SkillCategory;
  description: string;
  code: string;
}

export type SkillCategory =
  | "PROGRAMMING"
  | "FRONTEND"
  | "BACKEND"
  | "DATABASE"
  | "AI & DATA"
  | "TOOLS";

export const SKILL_CATEGORIES: SkillCategory[] = [
  "PROGRAMMING",
  "FRONTEND",
  "BACKEND",
  "DATABASE",
  "AI & DATA",
  "TOOLS",
];

export const SKILLS: SkillItem[] = [
  // PROGRAMMING
  {
    name: "JavaScript (ES6+)",
    category: "PROGRAMMING",
    description: "Core language for interactive web interfaces, asynchronous logic, and full-stack apps.",
    code: "JS",
  },
  {
    name: "Python",
    category: "PROGRAMMING",
    description: "Data analysis, machine learning workflows, and geospatial algorithm prototyping.",
    code: "PY",
  },
  {
    name: "C",
    category: "PROGRAMMING",
    description: "Foundational systems programming, memory models, and algorithmic problem solving.",
    code: "C",
  },

  // FRONTEND
  {
    name: "React.js",
    category: "FRONTEND",
    description: "Component-driven UI engineering with stateful workflows and modern hooks.",
    code: "RCT",
  },
  {
    name: "Next.js",
    category: "FRONTEND",
    description: "App Router architecture, server/client rendering, and production web optimization.",
    code: "NXT",
  },
  {
    name: "HTML5",
    category: "FRONTEND",
    description: "Semantic document structure, accessibility landmarks, and clean markup.",
    code: "H5",
  },
  {
    name: "CSS3",
    category: "FRONTEND",
    description: "Modern layout systems, custom properties, transitions, and responsive design.",
    code: "C3",
  },
  {
    name: "Tailwind CSS",
    category: "FRONTEND",
    description: "Utility-first design systems with precise spacing, typography, and theme tokens.",
    code: "TW",
  },
  {
    name: "Bootstrap",
    category: "FRONTEND",
    description: "Rapid responsive grid layouts and accessible UI component scaffolding.",
    code: "BS",
  },
  {
    name: "Three.js",
    category: "FRONTEND",
    description: "Real-time WebGL rendering, procedural geometry, materials, and camera choreography.",
    code: "3JS",
  },

  // BACKEND
  {
    name: "Node.js",
    category: "BACKEND",
    description: "Event-driven JavaScript runtime for scalable APIs and server-side services.",
    code: "NOD",
  },
  {
    name: "Express.js",
    category: "BACKEND",
    description: "Structured routing, middleware pipelines, and RESTful backend architecture.",
    code: "EXP",
  },
  {
    name: "REST APIs",
    category: "BACKEND",
    description: "Clean resource-oriented endpoints, validation, and client-server contracts.",
    code: "API",
  },

  // DATABASE
  {
    name: "MongoDB",
    category: "DATABASE",
    description: "Document-oriented schema design for flexible, retrieval-ready application data.",
    code: "MDB",
  },
  {
    name: "PostgreSQL",
    category: "DATABASE",
    description: "Relational data modeling, structured queries, and transactional integrity.",
    code: "PG",
  },
  {
    name: "SQL",
    category: "DATABASE",
    description: "Structured query design, joins, indexing concepts, and relational schemas.",
    code: "SQL",
  },

  // AI & DATA
  {
    name: "Machine Learning",
    category: "AI & DATA",
    description: "Model exploration, pattern recognition, and intelligent application workflows.",
    code: "ML",
  },
  {
    name: "Satellite Imagery Analysis",
    category: "AI & DATA",
    description: "SAR imagery inspection and surface anomaly detection concepts for marine monitoring.",
    code: "SAR",
  },
  {
    name: "AIS Data Analysis",
    category: "AI & DATA",
    description: "Historical vessel-tracking correlation and maritime trajectory analysis.",
    code: "AIS",
  },
  {
    name: "Spatial-Temporal Algorithms",
    category: "AI & DATA",
    description: "Time-and-location risk ranking and drift modeling across geographic coordinates.",
    code: "STA",
  },

  // TOOLS
  {
    name: "Git",
    category: "TOOLS",
    description: "Distributed version control, branching workflows, and clean commit history.",
    code: "GIT",
  },
  {
    name: "GitHub",
    category: "TOOLS",
    description: "Collaborative repository hosting, pull requests, and project maintenance.",
    code: "GH",
  },
  {
    name: "VS Code",
    category: "TOOLS",
    description: "Primary development environment configured for TypeScript, Python, and WebGL.",
    code: "VSC",
  },
  {
    name: "Postman",
    category: "TOOLS",
    description: "API endpoint testing, request inspection, and payload verification.",
    code: "PM",
  },
  {
    name: "API Integration",
    category: "TOOLS",
    description: "Connecting frontend interfaces with external services and backend endpoints.",
    code: "INT",
  },
  {
    name: "Application Deployment",
    category: "TOOLS",
    description: "Shipping production web applications to platforms like Render and Vercel.",
    code: "DEP",
  },
];
