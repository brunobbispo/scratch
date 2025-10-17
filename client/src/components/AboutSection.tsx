import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Palette, Camera, Layout, Sparkles } from "lucide-react";

interface AboutSectionProps {
  profileImage: string;
  name: string;
  title: string;
  bio: string;
}

const skills = [
  { icon: Palette, label: "Brand Design" },
  { icon: Layout, label: "UI/UX Design" },
  { icon: Camera, label: "Photography" },
  { icon: Sparkles, label: "Creative Direction" },
];

export default function AboutSection({ profileImage, name, title, bio }: AboutSectionProps) {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src={profileImage}
              alt={name}
              className="w-full max-w-md mx-auto rounded-2xl shadow-lg"
              data-testid="img-profile"
            />
          </div>

          <div>
            <h2 className="text-3xl md:text-5xl font-semibold mb-4">About Me</h2>
            <p className="text-xl text-primary font-medium mb-4">{title}</p>
            <p className="text-muted-foreground leading-relaxed mb-8 whitespace-pre-line">
              {bio}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {skills.map((skill) => (
                <Card
                  key={skill.label}
                  className="p-4 flex items-center gap-3 hover-elevate"
                  data-testid={`skill-${skill.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <skill.icon className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-sm font-medium">{skill.label}</span>
                </Card>
              ))}
            </div>

            <Button
              size="lg"
              onClick={() => window.location.href = "/contact"}
              data-testid="button-lets-work-together"
            >
              Let's Work Together
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
