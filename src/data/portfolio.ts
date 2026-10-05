import type {
  ExperienceItem,
  ProcessStep,
  Project,
  Service,
  StackGroup,
  Stat
} from "@/types";

/* ------------------------------------------------------------------------- */
/* Content lives here and only here. Copy, numbers, links — everything the    */
/* site renders is sourced from this file, so it can be updated without       */
/* touching a single component.                                               */
/* ------------------------------------------------------------------------- */

export const personalInfo = {
  name: "Arpit Kanani",
  monogram: "AK",
  title: "Full Stack & AI/ML Engineer",
  tagline: "Crafting resilient distributed systems and refined web applications.",
  bio: "Full Stack & AI/ML Engineer based in Morbi, Gujarat. I build fast, scalable web applications and intelligent systems.",
  aboutShort:
    "I specialize in modern full-stack development, distributed architectures, and practical AI/ML integrations. My focus is on writing clean, reliable code that solves real business problems.",
  location: "Morbi, Gujarat, India",
  email: "kananiarpit01@gmail.com",
  phone: "+91 9974625095",
  phoneHref: "+919974625095",
  whatsappUrl:
    "https://wa.me/919974625095?text=Hi%20Arpit,%20I%20would%20like%20to%20discuss%20a%20project.",
  githubUrl: "https://github.com/SavageStorm1",
  linkedinUrl: "https://www.linkedin.com/in/arpit-kanani-8b76663a2/?isSelfProfile=true",
  availability: "Available for freelance, contracts and full-time roles",
  availabilityShort: "Open to work",
  responseTime: "Replies within 24 hours"
};

export const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" }
];

/* Policy pages. Kept out of the main navigation on purpose — nobody wants a
   cookie notice between them and the work — but linked from every page in the
   footer, which is where a regulator, a journalist or a plaintiff looks
   first. */
export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Cookie Notice", href: "/cookies" },
  { label: "Copyright", href: "/copyright" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Security", href: "/security" }
];

/* Key metrics, animated on the home and about pages. */
export const statistics: Stat[] = [
  { value: 10, suffix: "+", label: "Projects built" },
  { value: 5, suffix: "+", label: "Happy clients" },
  { value: 100, suffix: "%", label: "Satisfaction" }
];

export const projects: Project[] = [
  {
    slug: "dairy-flow",
    title: "DairyFlow",
    subtitle: "Smart Dairy Logistics Platform",
    category: "Full Stack",
    year: "2025",
    liveUrl: "https://github.com/SavageStorm1/Dairy_flow#-design-system--uiux-standards",
    githubUrl: "https://github.com/SavageStorm1/Dairy_flow",
    description:
      "End-to-end dairy supply chain platform for milk collection tracking, automated pricing, and dispatch operations.",
    overview:
      "DairyFlow digitizes manual dairy cooperative ledgers, tracking milk collection, batch testing, and automated pricing with offline sync.",
    problem:
      "Co-operatives faced manual ledger errors, delayed fat testing reconciliations, and slow farmer payouts.",
    solution:
      "Built a responsive, offline-first web app with automated grade pricing, instant ledger balancing, and real-time dispatch queues.",
    techStack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    metrics: [
      { label: "Collection Speed", value: "2x Faster" },
      { label: "Calculation Errors", value: "Zero" },
      { label: "Sync Reliability", value: "100%" }
    ],
    featured: true
  },
  {
    slug: "nexus-agent",
    title: "NexusAgent",
    subtitle: "Autonomous Multi-Agent AI Engine",
    category: "AI/ML",
    year: "2025",
    githubUrl: "https://github.com/SavageStorm1",
    description:
      "Multi-agent LLM framework with automated tool calling, vector memory retrieval, and task execution.",
    overview:
      "NexusAgent orchestrates multiple specialized AI agents to execute complex workflows with deterministic tool calling.",
    problem:
      "Standard LLM scripts suffer from tool hallucinations and context drift during multi-step tasks.",
    solution:
      "Designed a DAG-based orchestration engine with strict JSON-schema validation and fast semantic vector search.",
    techStack: ["Python", "FastAPI", "PyTorch", "LangChain", "Qdrant", "Redis"],
    metrics: [
      { label: "Vector Search", value: "<35ms" },
      { label: "Tool Accuracy", value: "98%" },
      { label: "Token Savings", value: "40%" }
    ],
    featured: true
  },
  {
    slug: "flux-stream",
    title: "FluxStream",
    subtitle: "High-Throughput Event Queue",
    category: "Backend",
    year: "2024",
    githubUrl: "https://github.com/SavageStorm1",
    description:
      "Lightweight in-memory distributed event queue built for low-latency pub-sub messaging and telemetry.",
    overview:
      "A lightweight message queue designed for fast internal service communication with minimal memory footprint.",
    problem:
      "Heavy message brokers introduced unnecessary memory overhead for lightweight microservice architectures.",
    solution:
      "Implemented an in-memory circular ring buffer in Go with zero-copy network serialization and WebSocket fanout.",
    techStack: ["Go", "gRPC", "Redis", "Docker", "Prometheus"],
    metrics: [
      { label: "Throughput", value: "100k+/s" },
      { label: "p99 Latency", value: "<1ms" },
      { label: "Idle RAM", value: "16MB" }
    ],
    featured: true
  },
  {
    slug: "neural-vision",
    title: "NeuralVision",
    subtitle: "Edge Vision Inspection Pipeline",
    category: "AI/ML",
    year: "2024",
    githubUrl: "https://github.com/SavageStorm1",
    description:
      "Real-time automated defect detection system using quantized YOLO models for manufacturing quality control.",
    overview:
      "Computer vision inference pipeline detecting surface defects on manufacturing conveyor lines in real-time.",
    problem:
      "Manual visual inspection was slow, inconsistent, and failed to catch micro-cracks at high line speeds.",
    solution:
      "Deployed a GPU-accelerated edge inference worker running FP16 models with instant alert triggers.",
    techStack: ["Python", "PyTorch", "TensorRT", "OpenCV", "FastAPI"],
    metrics: [
      { label: "Inference Time", value: "7ms" },
      { label: "Accuracy", value: "99.4%" },
      { label: "FPS", value: "120 FPS" }
    ],
    featured: false
  }
];

export const stackGroups: StackGroup[] = [
  {
    key: "frontend",
    label: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "JavaScript", "HTML/CSS"]
  },
  {
    key: "backend",
    label: "Backend & APIs",
    items: ["Node.js", "Express", "Python", "FastAPI", "Go", "REST APIs", "WebSockets"]
  },
  {
    key: "databases",
    label: "Databases",
    items: ["PostgreSQL", "MongoDB", "Redis", "Supabase", "SQL"]
  },
  {
    key: "aiml",
    label: "AI-ML & Agents",
    items: ["PyTorch", "LangChain", "Vector DBs", "LLMs & Agents", "Computer Vision"]
  },
  {
    key: "tools",
    label: "Tools & DevOps",
    items: ["Git", "Docker", "Linux", "Figma", "Postman", "CI/CD"]
  }
];

/* Flat list used by the home marquee, de-duplicated across groups. */
export const marqueeTech = Array.from(
  new Set(stackGroups.flatMap((group) => group.items))
);

export const processSteps: ProcessStep[] = [
  {
    index: "01",
    title: "Scope",
    copy: "Goals, constraints, and a written definition of what done looks like."
  },
  {
    index: "02",
    title: "Architecture",
    copy: "Schema, API contracts, and stack decisions made before code."
  },
  {
    index: "03",
    title: "Development",
    copy: "Short cycles with visible, reviewable progress every few days."
  },
  {
    index: "04",
    title: "Deployment",
    copy: "Performance pass, deploy, monitoring, and a handover you can repeat."
  }
];

export const services: Service[] = [
  {
    number: "01",
    title: "Full Stack Web Development",
    description:
      "End-to-end web applications built with modern frontend and backend technologies.",
    deliverables: [
      "Custom Next.js & React Apps",
      "REST & GraphQL APIs",
      "Database Design",
      "Responsive UI"
    ]
  },
  {
    number: "02",
    title: "AI/ML & Agent Integration",
    description:
      "Integrating intelligent LLM workflows, automated agents, and vector search into your product.",
    deliverables: [
      "AI Agents & Tool Calling",
      "Semantic Search (RAG)",
      "Model Fine-tuning",
      "FastAPI Backends"
    ]
  },
  {
    number: "03",
    title: "Backend & API Architecture",
    description:
      "High-performance APIs, microservices, and databases engineered for speed and scale.",
    deliverables: [
      "Scalable REST APIs",
      "Database Optimization",
      "Redis Caching",
      "Real-Time WebSockets"
    ]
  },
  {
    number: "04",
    title: "Performance Optimization",
    description:
      "Speeding up web apps, optimizing database queries, and improving Core Web Vitals.",
    deliverables: [
      "Speed Audit",
      "Database Indexing",
      "Bundle Size Reduction",
      "Code Refactoring"
    ]
  }
];

export const experience: ExperienceItem[] = [
  {
    period: "2024 — Present",
    role: "Full Stack & AI/ML Engineer",
    company: "Freelance & Open Source",
    location: "Morbi, Gujarat",
    description:
      "Building production web apps and distributed systems including DairyFlow and NexusAgent."
  },
  {
    period: "2023 — 2024",
    role: "Software Developer",
    company: "Web Development",
    location: "Gujarat, India",
    description:
      "Developed modern web applications using React, Node.js, and relational databases."
  }
];

export const faqs = [
  {
    question: "What services do you offer?",
    answer:
      "Full stack web development, AI/ML integrations, backend APIs, and performance optimization."
  },
  {
    question: "Are you available for work?",
    answer:
      "Yes, I am currently available for freelance projects, contracts, and full-time opportunities."
  },
  {
    question: "How do we get started?",
    answer:
      "Send a message via the contact form, email, or WhatsApp, and I will reply within 24 hours."
  }
];
