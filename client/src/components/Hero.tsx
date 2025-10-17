import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import heroImage from "@assets/generated_images/Hero_image_abstract_architecture_38d13227.png";

export default function Hero() {
  const scrollToPortfolio = () => {
    const portfolioSection = document.getElementById("portfolio-preview");
    portfolioSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Creative portfolio hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background/80" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-foreground drop-shadow-lg">
          Creative Designer &<br />Visual Storyteller
        </h1>
        <p className="text-lg md:text-xl text-foreground/90 mb-8 max-w-2xl mx-auto drop-shadow-md">
          Crafting exceptional brand experiences through thoughtful design, photography, and digital innovation
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button
            size="lg"
            onClick={scrollToPortfolio}
            data-testid="button-view-work"
            className="backdrop-blur-sm bg-primary/90 hover:bg-primary border border-primary-border"
          >
            View My Work
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => window.location.href = "/contact"}
            data-testid="button-get-in-touch"
            className="backdrop-blur-sm bg-background/20 border-foreground/20"
          >
            Get In Touch
          </Button>
        </div>
      </div>

      <button
        onClick={scrollToPortfolio}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
        data-testid="button-scroll-indicator"
        aria-label="Scroll down"
      >
        <ArrowDown className="h-6 w-6 text-foreground/70" />
      </button>
    </section>
  );
}
