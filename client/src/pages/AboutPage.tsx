import AboutSection from "@/components/AboutSection";
import profileImage from "@assets/generated_images/Professional_creative_portrait_photo_9ffba222.png";
import { Card } from "@/components/ui/card";

const experience = [
  {
    role: "Senior Creative Designer",
    company: "Design Studio Co.",
    period: "2020 - Present",
    description: "Leading brand and digital projects for global clients",
  },
  {
    role: "Visual Designer",
    company: "Creative Agency",
    period: "2017 - 2020",
    description: "Developed comprehensive design systems and brand identities",
  },
  {
    role: "Freelance Designer",
    company: "Independent",
    period: "2015 - 2017",
    description: "Worked with startups and small businesses on branding",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-24">
      <AboutSection
        profileImage={profileImage}
        name="Jordan Rivers"
        title="Creative Designer & Visual Artist"
        bio="I'm a multidisciplinary creative with over 8 years of experience bringing bold ideas to life. My work bridges the gap between strategic thinking and beautiful execution, helping brands tell their stories through compelling visuals.

My approach combines research-driven strategy with hands-on creativity. I believe great design isn't just about making things look good—it's about solving problems and creating meaningful connections.

When I'm not designing, you'll find me exploring new cities with my camera or experimenting with new creative techniques."
      />

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <h2 className="text-3xl md:text-4xl font-semibold mb-12">Experience</h2>
          <div className="space-y-6">
            {experience.map((job, index) => (
              <Card key={index} className="p-6 hover-elevate" data-testid={`experience-${index}`}>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <h3 className="text-xl font-semibold">{job.role}</h3>
                  <span className="text-sm text-muted-foreground">{job.period}</span>
                </div>
                <p className="text-primary font-medium mb-2">{job.company}</p>
                <p className="text-muted-foreground">{job.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
