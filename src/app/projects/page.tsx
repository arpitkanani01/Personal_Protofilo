import type { Metadata } from "next";
import { Fragment } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectsIndex } from "@/components/visual/ProjectsIndex";
import { projects } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected work by Arpit Kanani — full-stack platforms, AI/ML systems, backend infrastructure and computer vision pipelines."
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
      <PageHeader
        index="02"
        kicker="Projects"
        lines={[
          "Systems that",
          <Fragment key="accent">
            <em className="italic text-ember">shipped.</em>
          </Fragment>
        ]}
        lede="Four builds across logistics, agents, messaging infrastructure and machine vision — each one designed, engineered and pushed to production."
      />

      <ProjectsIndex projects={projects} />
    </div>
  );
}
