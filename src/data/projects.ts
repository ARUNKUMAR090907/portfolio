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
    title: "VYNORA — AI Government Scheme Copilot",
    category: "AI / Full-Stack Development",
    status: "Full-Stack AI Platform",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "RAG"],
    summary:
      "An AI-powered government assistance platform helping students, working professionals, and citizens discover relevant government schemes, courses, internships, and apprenticeships.",
    description:
      "VYNORA is an AI-powered government assistance platform designed to help students, working professionals and citizens discover relevant government schemes, educational courses, internships and apprenticeships through structured eligibility workflows and multilingual support.",
    features: [
      "Multilingual interface with English, Tamil, and Hindi support",
      "Government scheme discovery across education, career, and citizen welfare",
      "Eligibility-oriented guided workflows",
      "Structured information retrieval powered by RAG concepts",
      "AI-powered conversational assistance",
      "Backend REST API architecture with Node.js & Express.js",
      "MongoDB database organization for scheme and eligibility records",
    ],
    contributions: [
      "Designed the AI-powered government scheme portal user experience and multilingual flow.",
      "Architected the MongoDB database structure for scheme categorization and retrieval.",
      "Contributed to full-stack integration connecting React.js frontend views with Express.js APIs.",
    ],
    architectureNotes: [
      "Client layer built with React.js supporting dynamic language switching (EN / TA / HI).",
      "Express.js service layer handling structured query routing and retrieval orchestration.",
      "MongoDB collections organized around scheme eligibility criteria, categories, and metadata.",
    ],
    links: {
      github: "https://github.com/ARUNKUMAR090907",
    },
    accentColor: "#22d3ee",
    visualType: "vynora",
  },
  {
    slug: "sparkcakes",
    index: "02",
    name: "SPARKCAKES",
    title: "SparkCakes — Interactive E-commerce Experience",
    category: "Frontend / Interactive Web Development",
    status: "Deployed Web Application",
    techStack: ["React.js", "JavaScript", "Tailwind CSS", "Three.js", "Framer Motion"],
    summary:
      "A responsive interactive web application focused on dynamic product selection, 3D visual presentation, and fluid motion transitions.",
    description:
      "SparkCakes is a responsive interactive web application focused on dynamic product selection and visually engaging user experiences, combining Three.js 3D visuals with Framer Motion transitions and Tailwind CSS styling.",
    features: [
      "Responsive interface across desktop, tablet, and mobile viewports",
      "Interactive product selection experience",
      "Three-dimensional product visuals powered by Three.js",
      "Framer Motion UI transitions and animated elements",
      "Production deployment on Render",
      "Managed with Git and GitHub version control",
    ],
    contributions: [
      "Engineered interactive frontend components in React.js and Tailwind CSS.",
      "Integrated Three.js 3D product presentation with lighting and motion.",
      "Implemented Framer Motion page and component transitions and deployed to Render.",
    ],
    architectureNotes: [
      "Component-based React.js architecture with modular product state selection.",
      "Three.js canvas layer synchronized with user product interactions.",
      "Deployed and hosted on Render with GitHub-backed version control.",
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
    title: "ATLANTIS AI — Marine Oil Spill Detection and Vessel Attribution",
    category: "AI / Geospatial Technology / Data Analysis",
    status: "Research & Engineering Prototype",
    techStack: [
      "Python",
      "Satellite SAR Imagery",
      "AIS Data",
      "Machine Learning",
      "Spatial-Temporal Algorithms",
    ],
    summary:
      "A prototype system designed to investigate potential marine oil spills through satellite SAR imagery analysis and historical AIS vessel-tracking correlation.",
    description:
      "ATLANTIS AI is a prototype system designed to investigate potential marine oil spills through satellite imagery analysis and vessel-tracking correlation, combining SAR imagery concepts, historical AIS vessel trajectories, and spatial-temporal risk ranking.",
    features: [
      "Satellite oil-spill detection concept using SAR imagery analysis",
      "Spill location and extent assessment workflows",
      "Historical AIS vessel trajectory correlation",
      "Spatial-temporal risk ranking for vessel attribution",
      "Wind and ocean-current drift modelling concepts",
      "Clearly scoped as an investigative prototype",
    ],
    contributions: [
      "Designed the prototype workflow combining SAR imagery analysis with AIS vessel correlation.",
      "Explored spatial-temporal algorithms for ranking candidate vessels near detected anomalies.",
      "Structured the conceptual analytical dashboard for geospatial inspection.",
    ],
    architectureNotes: [
      "Prototype pipeline ingests SAR imagery regions alongside historical AIS coordinate logs.",
      "Spatial-temporal matching evaluates vessel proximity within drift-adjusted time windows.",
      "Analytical interface visualizes coordinates, vector overlays, and candidate risk rankings.",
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
