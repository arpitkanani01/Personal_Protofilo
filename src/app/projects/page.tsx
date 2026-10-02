import { projects } from "@/data/portfolio";
import { PageHeader } from "@/components/PageHeader";
import { ProjectsDirectory } from "@/components/ProjectsDirectory";

export const metadata = {
  title: "Projects | Arpit Kanani — Full Stack & AI/ML Engineer",
  description: "Projects and software systems engineered by Arpit Kanani."
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-6 sm:px-8">
      <PageHeader
        eyebrow="Portfolio"
        title="Projects"
        description="A directory of web applications, AI systems, and backend infrastructure I've built."
      />

      <div className="mt-6">
        <ProjectsDirectory initialProjects={projects} />
      </div>
    </div>
  );
}
