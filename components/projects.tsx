import SectionHeading from "./section-heading";
import { projectsData } from "@/lib/data";
import Project from "./project";

export default function Projects() {
  return (
    <section
      id="projects"
      className="mb-24 w-full max-w-[48rem] scroll-mt-20 sm:mb-36 sm:scroll-mt-28"
    >
      <SectionHeading>My Projects</SectionHeading>
      <div className="space-y-5 sm:space-y-8">
        {projectsData.map((project, index) => (
          <Project key={project.title} {...project} flipped={index % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
