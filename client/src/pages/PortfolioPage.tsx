import PortfolioGallery from "@/components/PortfolioGallery";
import brandingImage from "@assets/generated_images/Branding_project_mockup_showcase_bb567d63.png";
import uiImage from "@assets/generated_images/Digital_design_UI_showcase_2a2870fc.png";
import photoImage from "@assets/generated_images/Editorial_photography_portrait_showcase_f9b74aeb.png";
import packagingImage from "@assets/generated_images/Packaging_design_product_mockup_7d609f7f.png";
import abstractImage from "@assets/generated_images/Abstract_geometric_design_artwork_770d93fb.png";
import webImage from "@assets/generated_images/Responsive_web_design_showcase_88b7d341.png";

export default function PortfolioPage() {
  const allProjects = [
    {
      id: "1",
      title: "Modern Brand Identity",
      category: "Branding",
      description: "A comprehensive brand identity system for a sustainable fashion startup, featuring minimalist aesthetics and eco-conscious messaging.",
      image: brandingImage,
      href: "/portfolio#project-1",
    },
    {
      id: "2",
      title: "Fitness App Interface",
      category: "Digital",
      description: "User-centered mobile app design with intuitive tracking features and motivational UI elements for better health outcomes.",
      image: uiImage,
      href: "/portfolio#project-2",
    },
    {
      id: "3",
      title: "Editorial Photography",
      category: "Photography",
      description: "Cinematic portrait series exploring themes of identity and self-expression through dramatic lighting and composition.",
      image: photoImage,
      href: "/portfolio#project-3",
    },
    {
      id: "4",
      title: "Product Packaging Design",
      category: "Branding",
      description: "Premium packaging solution that balances luxury appeal with sustainable materials and unboxing experience.",
      image: packagingImage,
      href: "/portfolio#project-4",
    },
    {
      id: "5",
      title: "Abstract Art Series",
      category: "Design",
      description: "Experimental geometric compositions exploring color theory and spatial relationships in contemporary visual art.",
      image: abstractImage,
      href: "/portfolio#project-5",
    },
    {
      id: "6",
      title: "Responsive Web Platform",
      category: "Digital",
      description: "Full-scale web application design with seamless cross-device experience and accessible interface patterns.",
      image: webImage,
      href: "/portfolio#project-6",
    },
  ];

  const categories = ["Branding", "Digital", "Photography", "Design"];

  return (
    <div className="pt-24">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-12">
        <div className="mb-12">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
            Portfolio
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            A curated selection of my work spanning brand identity, digital design, photography, and creative direction
          </p>
        </div>
      </div>
      
      <PortfolioGallery projects={allProjects} categories={categories} />
    </div>
  );
}
