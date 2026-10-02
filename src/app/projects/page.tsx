import { projects } from "@/data/portfolio";
import { PageHeader } from "@/components/PageHeader";
import { ProjectsDirectory } from "@/components/ProjectsDirectory";
import { PageBackdrop } from "@/components/PageBackdrop";

export const metadata = {
  title: "Projects | Arpit Kanani — Full Stack & AI/ML Engineer",
  description:
    "A directory of full-stack applications, AI systems, and backend infrastructure built by Arpit Kanani."
};

export default function ProjectsPage() {
  return (
    <div className="relative overflow-hidden">
      <PageBackdrop height="600px" />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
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
