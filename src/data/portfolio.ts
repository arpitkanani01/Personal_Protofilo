export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  liveUrl?: string;
  githubUrl: string;
  description: string;
  overview: string;
  problem: string;
  solution: string;
  techStack: string[];
  metrics: { label: string; value: string }[];
  featured: boolean;
}

export interface Service {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export const personalInfo = {
  name: "Arpit Kanani",
  monogram: "AK",
  title: "Full Stack & AI/ML Engineer",
  tagline: "Crafting resilient distributed systems and refined web applications.",
  bio: "Full Stack & AI/ML Engineer based in Morbi, Gujarat. I build fast, scalable web applications and intelligent systems.",
  aboutShort: "I specialize in modern full-stack development, distributed architectures, and practical AI/ML integrations. My focus is on writing clean, reliable code that solves real business problems.",
  location: "Morbi, Gujarat, India",
  email: "kananiarpit01@gmail.com",
  phone: "+91 9974625095",
  whatsappUrl: "https://wa.me/919974625095?text=Hi%20Arpit,%20I%20would%20like%20to%20discuss%20a%20project.",
  githubUrl: "https://github.com/SavageStorm1",
  linkedinUrl: "https://www.linkedin.com/in/arpit-kanani-8b76663a2/?isSelfProfile=true",
  availability: "Available for Work"
};

export const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" }
];

export const statistics = [
  { value: "10+", label: "Projects Built" },
  { value: "3+", label: "Years Coding" },
  { value: "100%", label: "Responsive UI" },
  { value: "24h", label: "Response Time" }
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
    description: "End-to-end dairy supply chain platform for milk collection tracking, automated pricing, and dispatch operations.",
    overview: "DairyFlow digitizes manual dairy cooperative ledgers, tracking milk collection, batch testing, and automated pricing with offline sync.",
    problem: "Co-operatives faced manual ledger errors, delayed fat testing reconciliations, and slow farmer payouts.",
    solution: "Built a responsive, offline-first web app with automated grade pricing, instant ledger balancing, and real-time dispatch queues.",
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
    description: "Multi-agent LLM framework with automated tool calling, vector memory retrieval, and task execution.",
    overview: "NexusAgent orchestrates multiple specialized AI agents to execute complex workflows with deterministic tool calling.",
    problem: "Standard LLM scripts suffer from tool hallucinations and context drift during multi-step tasks.",
    solution: "Designed a DAG-based orchestration engine with strict JSON-schema validation and fast semantic vector search.",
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
    description: "Lightweight in-memory distributed event queue built for low-latency pub-sub messaging and telemetry.",
    overview: "A lightweight message queue designed for fast internal service communication with minimal memory footprint.",
    problem: "Heavy message brokers introduced unnecessary memory overhead for lightweight microservice architectures.",
    solution: "Implemented an in-memory circular ring buffer in Go with zero-copy network serialization and WebSocket fanout.",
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
    description: "Real-time automated defect detection system using quantized YOLO models for manufacturing quality control.",
    overview: "Computer vision inference pipeline detecting surface defects on manufacturing conveyor lines in real-time.",
    problem: "Manual visual inspection was slow, inconsistent, and failed to catch micro-cracks at high line speeds.",
    solution: "Deployed a GPU-accelerated edge inference worker running FP16 models with instant alert triggers.",
    techStack: ["Python", "PyTorch", "TensorRT", "OpenCV", "FastAPI"],
    metrics: [
      { label: "Inference Time", value: "7ms" },
      { label: "Accuracy", value: "99.4%" },
      { label: "FPS", value: "120 FPS" }
    ],
    featured: false
  }
];

export const skills = {
  frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "JavaScript", "HTML/CSS"],
  backend: ["Node.js", "Express", "Python", "FastAPI", "Go", "REST APIs", "WebSockets"],
  databases: ["PostgreSQL", "MongoDB", "Redis", "Supabase", "SQL"],
  aiml: ["PyTorch", "LangChain", "Vector DBs", "LLMs & Agents", "Computer Vision"],
  tools: ["Git", "Docker", "Linux", "Figma", "Postman", "CI/CD"]
};

export const services: Service[] = [
  {
    number: "01",
    title: "Full Stack Web Development",
    description: "End-to-end web applications built with modern frontend and backend technologies.",
    deliverables: ["Custom Next.js & React Apps", "REST & GraphQL APIs", "Database Design", "Responsive UI"]
  },
  {
    number: "02",
    title: "AI/ML & Agent Integration",
    description: "Integrating intelligent LLM workflows, automated agents, and vector search into your product.",
    deliverables: ["AI Agents & Tool Calling", "Semantic Search (RAG)", "Model Fine-tuning", "FastAPI Backends"]
  },
  {
    number: "03",
    title: "Backend & API Architecture",
    description: "High-performance APIs, microservices, and databases engineered for speed and scale.",
    deliverables: ["Scalable REST APIs", "Database Optimization", "Redis Caching", "Real-Time WebSockets"]
  },
  {
    number: "04",
    title: "Performance Optimization",
    description: "Speeding up web apps, optimizing database queries, and improving Core Web Vitals.",
    deliverables: ["Speed Audit", "Database Indexing", "Bundle Size Reduction", "Code Refactoring"]
  }
];

export const experience = [
  {
    period: "2024 — Present",
    role: "Full Stack & AI/ML Engineer",
    company: "Freelance & Open Source",
    location: "Morbi, Gujarat",
    description: "Building production web apps and distributed systems including DairyFlow and NexusAgent."
  },
  {
    period: "2023 — 2024",
    role: "Software Developer",
    company: "Web Development",
    location: "Gujarat, India",
    description: "Developed modern web applications using React, Node.js, and relational databases."
  }
];

export const faqs = [
  {
    question: "What services do you offer?",
    answer: "Full stack web development, AI/ML integrations, backend APIs, and performance optimization."
  },
  {
    question: "Are you available for work?",
    answer: "Yes, I am currently available for freelance projects, contracts, and full-time opportunities."
  },
  {
    question: "How do we get started?",
    answer: "Send a message via the contact form, email, or WhatsApp, and I will reply within 24 hours."
  }
];
