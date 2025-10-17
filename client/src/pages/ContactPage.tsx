import ContactForm from "@/components/ContactForm";
import { Card } from "@/components/ui/card";
import { Mail, Linkedin, Instagram } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="pt-24">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-12 md:py-24">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
            Let's Work Together
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have a project in mind? I'd love to hear about it. Send me a message and I'll get back to you as soon as possible.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <ContactForm />
          </div>

          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Get In Touch</h3>
              <div className="space-y-4">
                <a
                  href="mailto:hello@example.com"
                  className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-email"
                >
                  <Mail className="h-5 w-5 text-primary" />
                  hello@example.com
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-linkedin"
                >
                  <Linkedin className="h-5 w-5 text-primary" />
                  Connect on LinkedIn
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-instagram"
                >
                  <Instagram className="h-5 w-5 text-primary" />
                  Follow on Instagram
                </a>
              </div>
            </Card>

            <Card className="p-6 bg-card">
              <h3 className="text-xl font-semibold mb-4">Working Hours</h3>
              <p className="text-muted-foreground">
                Monday - Friday<br />
                9:00 AM - 6:00 PM EST
              </p>
              <p className="text-sm text-muted-foreground mt-4">
                I typically respond within 24-48 hours
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
