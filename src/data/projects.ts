export interface ProjectData {
  slug: string;
  index: string;
  name: string;
  title: string;
  category: string;
  status: string;
  techStack: string[];
  summary: string;
  description: string;
  features: string[];
  contributions: string[];
  architectureNotes: string[];
  links: {
    github?: string;
    live?: string;
  };
  accentColor: string;
  visualType: "vynora" | "sparkcakes" | "atlantis";
}

export const PROJECTS: ProjectData[] = [
  {
    slug: "vynora",
    index: "01",
    name: "VYNORA",
    title: "Vynora — AI Government Scheme Copilot",
    category: "AI / Full-Stack Development",
    status: "Full-Stack Prototype",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    summary:
      "Built a full-stack prototype for government scheme discovery with a multi-language UI (English, Tamil, Hindi) and custom eligibility workflows.",
    description:
      "Built a full-stack prototype for scheme discovery with a multi-language UI (English, Tamil, Hindi). Designed custom eligibility workflows to match citizen profiles with applicable schemes and architected RESTful APIs and MongoDB schemas for efficient querying of scheme datasets.",
    features: [
      "Multi-language UI supporting English, Tamil, and Hindi",
      "Custom eligibility workflows matching citizen profiles to schemes",
      "Government scheme discovery across education and citizen programs",
      "RESTful APIs for structured query handling",
      "MongoDB schemas designed for efficient querying of scheme datasets",
    ],
    contributions: [
      "Built a full-stack prototype for scheme discovery with a multi-language UI (English, Tamil, Hindi).",
      "Designed custom eligibility workflows to match citizen profiles with applicable schemes.",
      "Architected RESTful APIs and MongoDB schemas for efficient querying of scheme datasets.",
    ],
    architectureNotes: [
      "Client interface built in React.js with dynamic English, Tamil, and Hindi language switching.",
      "Node.js and Express.js REST API layer serving scheme discovery and eligibility matching routes.",
      "MongoDB collections structured for fast filtering across eligibility attributes.",
    ],
    links: {
      github: "https://github.com/ARUNKUMAR090907",
    },
    accentColor: "#38bdf8",
    visualType: "vynora",
  },
  {
    slug: "sparkcakes",
    index: "02",
    name: "SPARKCAKES",
    title: "SparkCakes — Interactive Web Application",
    category: "Frontend / Interactive Web Development",
    status: "Live on Render",
    techStack: ["React.js", "Tailwind CSS", "Framer Motion", "Three.js"],
    summary:
      "Developed a mobile-responsive web application for dynamic product selection with fluid animations built using Framer Motion and Three.js.",
    description:
      "Developed a mobile-responsive web application for dynamic product selection, with fluid animations built using Framer Motion and Three.js. Deployed live on Render with full version control through Git and GitHub.",
    features: [
      "Mobile-responsive layout for dynamic product selection",
      "Fluid UI animations built with Framer Motion",
      "Interactive 3D product visuals powered by Three.js",
      "Styled with Tailwind CSS",
      "Deployed live on Render with full Git and GitHub version control",
    ],
    contributions: [
      "Developed a mobile-responsive web application for dynamic product selection.",
      "Implemented fluid animations and interactive 3D visuals using Framer Motion and Three.js.",
      "Deployed live on Render with full version control through Git and GitHub.",
    ],
    architectureNotes: [
      "Modular React.js components paired with Tailwind CSS responsive utilities.",
      "Three.js 3D visual presentation synchronized with product selection state.",
      "Continuous version control via Git/GitHub and production hosting on Render.",
    ],
    links: {
      github: "https://github.com/ARUNKUMAR090907",
      live: "https://sparkvr2.onrender.com",
    },
    accentColor: "#7dd3fc",
    visualType: "sparkcakes",
  },
  {
    slug: "atlantis-ai",
    index: "03",
    name: "ATLANTIS AI",
    title: "Atlantis AI — Marine Oil Spill Detection System",
    category: "AI / Geospatial Technology / Data Analysis",
    status: "Prototype",
    techStack: ["Python", "Satellite Imagery", "AIS Data", "ML"],
    summary:
      "Engineered a prototype that correlates satellite imagery with AIS vessel tracking data and applies spatial-temporal risk ranking to identify potential oil spill sources.",
    description:
      "Engineered a prototype that correlates satellite imagery with AIS vessel tracking data to identify potential oil spill sources, applying a spatial-temporal algorithm to rank oil spill risks for prioritised monitoring.",
    features: [
      "Correlates satellite imagery with AIS vessel tracking data",
      "Identifies potential marine oil spill sources",
      "Applies a spatial-temporal algorithm for oil spill risk ranking",
      "Prioritised monitoring workflow for maritime anomalies",
    ],
    contributions: [
      "Engineered a prototype correlating satellite imagery with AIS vessel tracking data to identify potential oil spill sources.",
      "Applied a spatial-temporal algorithm to rank oil spill risks for prioritised monitoring.",
    ],
    architectureNotes: [
      "Python-based prototype ingesting satellite imagery detections alongside historical AIS vessel logs.",
      "Spatial-temporal correlation ranks candidate vessels by proximity and trajectory alignment.",
    ],
    links: {
      github: "https://github.com/ARUNKUMAR090907",
    },
    accentColor: "#38bdf8",
    visualType: "atlantis",
  },
];

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
