import Hero from "@/components/Hero";
import PortfolioGallery from "@/components/PortfolioGallery";
import AboutSection from "@/components/AboutSection";
import brandingImage from "@assets/generated_images/Branding_project_mockup_showcase_bb567d63.png";
import uiImage from "@assets/generated_images/Digital_design_UI_showcase_2a2870fc.png";
import photoImage from "@assets/generated_images/Editorial_photography_portrait_showcase_f9b74aeb.png";
import packagingImage from "@assets/generated_images/Packaging_design_product_mockup_7d609f7f.png";
import abstractImage from "@assets/generated_images/Abstract_geometric_design_artwork_770d93fb.png";
import webImage from "@assets/generated_images/Responsive_web_design_showcase_88b7d341.png";
import profileImage from "@assets/generated_images/Professional_creative_portrait_photo_9ffba222.png";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const featuredProjects = [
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
  ];

  const categories = ["Branding", "Digital", "Photography"];

  return (
    <>
      <Hero />
      
      <div id="portfolio-preview">
        <PortfolioGallery projects={featuredProjects} categories={categories} />
      </div>

      <section className="py-16 md:py-24 text-center">
        <div className="max-w-3xl mx-auto px-6 md:px-8">
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">
            Want to see more?
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Explore my complete portfolio featuring projects across branding, digital design, and photography
          </p>
          <Button
            size="lg"
            onClick={() => window.location.href = "/portfolio"}
            data-testid="button-view-all-projects"
          >
            View All Projects
          </Button>
        </div>
      </section>

      <AboutSection
        profileImage={profileImage}
        name="Jordan Rivers"
        title="Creative Designer & Visual Artist"
        bio="I'm a multidisciplinary creative with over 8 years of experience bringing bold ideas to life. My work bridges the gap between strategic thinking and beautiful execution, helping brands tell their stories through compelling visuals.

When I'm not designing, you'll find me exploring new cities with my camera or experimenting with new creative techniques."
      />
    </>
  );
}
