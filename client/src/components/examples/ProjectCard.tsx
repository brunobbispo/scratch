import ProjectCard from '../ProjectCard'
import brandingImage from "@assets/generated_images/Branding_project_mockup_showcase_bb567d63.png";

export default function ProjectCardExample() {
  const mockProject = {
    id: "1",
    title: "Brand Identity Design",
    category: "Branding",
    description: "A comprehensive brand identity system for a modern tech startup, including logo, typography, and brand guidelines.",
    image: brandingImage,
    href: "/project/1"
  };

  return (
    <div className="max-w-sm">
      <ProjectCard 
        project={mockProject} 
        onClick={() => console.log('Project clicked')} 
      />
    </div>
  );
}
