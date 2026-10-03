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

export interface ProcessStep {
  index: string;
  title: string;
  copy: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  description: string;
}

export interface StackGroup {
  key: string;
  label: string;
  items: string[];
}

export interface Stat {
  /** Raw number the counter animates towards, e.g. 10 */
  value: number;
  /** Rendered after the number: "+", "%", … */
  suffix: string;
  label: string;
}
