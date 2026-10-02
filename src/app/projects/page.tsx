import { projects } from "@/data/portfolio";
import { PageHeader } from "@/components/PageHeader";
import { ProjectsDirectory } from "@/components/ProjectsDirectory";

export const metadata = {
  title: "Projects | Arpit Kanani — Full Stack & AI/ML Engineer",
  description:
    "A directory of full-stack applications, AI systems, and backend infrastructure built by Arpit Kanani."
};

export default function ProjectsPage() {
  return (
    <div className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute -right-32 top-8 h-80 w-80 rounded-full bg-accent/15 blur-3xl animate-float"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 sm:px-8">
        <PageHeader
          eyebrow="Portfolio"
          title="Projects"
          description="A directory of web applications, AI systems, and open source projects."
        />

        <ProjectsDirectory initialProjects={projects} />
      </div>
    </div>
  );
}
