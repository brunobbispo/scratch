import PortfolioGallery from '../PortfolioGallery'
import brandingImage from "@assets/generated_images/Branding_project_mockup_showcase_bb567d63.png";
import uiImage from "@assets/generated_images/Digital_design_UI_showcase_2a2870fc.png";
import photoImage from "@assets/generated_images/Editorial_photography_portrait_showcase_f9b74aeb.png";

export default function PortfolioGalleryExample() {
  const mockProjects = [
    {
      id: "1",
      title: "Brand Identity System",
      category: "Branding",
      description: "Complete brand identity for a modern tech startup",
      image: brandingImage,
      href: "/project/1"
    },
    {
      id: "2",
      title: "Mobile App Design",
      category: "Digital",
      description: "UI/UX design for a fitness tracking application",
      image: uiImage,
      href: "/project/2"
    },
    {
      id: "3",
      title: "Editorial Portrait",
      category: "Photography",
      description: "Fashion editorial for lifestyle magazine",
      image: photoImage,
      href: "/project/3"
    }
  ];

  const categories = ["Branding", "Digital", "Photography"];

  return <PortfolioGallery projects={mockProjects} categories={categories} />
}
