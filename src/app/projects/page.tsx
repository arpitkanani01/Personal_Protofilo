import { projects } from "@/data/portfolio";
import { PageHeader } from "@/components/PageHeader";
import { ProjectsDirectory } from "@/components/ProjectsDirectory";

export const metadata = {
  title: "Projects | Arpit Kanani — Full Stack & AI/ML Engineer",
  description: "Projects and software systems engineered by Arpit Kanani."
};

export default function ProjectsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-10 space-y-10 bg-white text-black">
      <PageHeader
        title="Projects"
        description="A directory of web applications, AI systems, and open source projects."
      />

      <ProjectsDirectory initialProjects={projects} />
    </div>
  );
}
