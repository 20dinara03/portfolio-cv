import { getFeaturedProjects } from "@/data/projects";
import { SectionHeading } from "./SectionHeading";
import { FeaturedProjectCard } from "./projects/FeaturedProjectCard";

export function FeaturedProjects() {
  const featured = getFeaturedProjects();

  return (
    <section id="projects" className="scroll-mt-20 border-t border-border py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Selected commercial and engineering work"
          description="Featured commercial frontend projects first, then university team work and an independent AI platform — additional projects are listed below."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {featured.map((project, i) => (
            <FeaturedProjectCard
              key={project.id}
              project={project}
              priority={i < 2}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
