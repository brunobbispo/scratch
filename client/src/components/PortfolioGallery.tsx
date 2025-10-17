import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import ProjectCard, { type Project } from "./ProjectCard";

interface PortfolioGalleryProps {
  projects: Project[];
  categories: string[];
}

export default function PortfolioGallery({ projects, categories }: PortfolioGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const handleProjectClick = (project: Project) => {
    console.log('Project clicked:', project.title);
    window.location.href = project.href;
  };

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="mb-12">
          <h2 className="text-3xl md:text-5xl font-semibold mb-4">Featured Work</h2>
          <p className="text-muted-foreground text-lg">
            Explore projects across different creative disciplines
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-12" data-testid="filter-categories">
          {["All", ...categories].map((category) => (
            <Badge
              key={category}
              variant={activeCategory === category ? "default" : "secondary"}
              className="cursor-pointer px-4 py-2 text-sm font-medium rounded-full hover-elevate active-elevate-2"
              onClick={() => setActiveCategory(category)}
              data-testid={`filter-${category.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {category}
            </Badge>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => handleProjectClick(project)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
