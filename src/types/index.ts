export interface ProjectMetric {
  label: string;
  value: string;
}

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
  metrics: ProjectMetric[];
  featured: boolean;
}

export interface Service {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  description: string;
}
