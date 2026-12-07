import { PROJECTS } from "@/data/resume";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import ProjectTabs from "./ProjectTabs";

// Project write-ups (description, key contributions, technologies), shown as
// browser tabs: one tab per project. See ProjectTabs.
export default function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-24 space-y-6">
      <SectionHeader command="ls ~/projects" title="Projects" />
      <ProjectTabs projects={PROJECTS} />
    </section>
  );
}
