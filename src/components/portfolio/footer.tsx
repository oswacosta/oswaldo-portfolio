import { Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const socialLinks = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/oswaldo-acosta-m/",
    icon: Linkedin,
  },
  {
    name: "GitHub",
    url: "https://github.com/oswaldo-acosta",
    icon: Github,
  },
  {
    name: "Email",
    url: "mailto:oswacosta350@hotmail.com",
    icon: Mail,
  },
];

export function Footer() {
  return (
    <footer className="bg-background border-t border-border/20 py-12">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h3 className="font-headline text-2xl md:text-3xl font-bold text-primary mb-4">
          ¿Tienes un proyecto en mente o una vacante en tu equipo?
        </h3>
        <p className="font-code text-lg md:text-xl text-accent mb-8">
          ¡Hablemos!
        </p>
        <div className="flex justify-center items-center gap-4 mb-8">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Mi ${link.name}`}
            >
              <Button variant="outline" size="icon" className="bg-background/20 border-primary/50 hover:bg-primary/10 hover:border-primary">
                <link.icon className="h-5 w-5 text-primary" />
              </Button>
            </a>
          ))}
        </div>
        <div className="font-code text-sm text-foreground/50">
          <p>Diseñado y construido con ❤️</p>
        </div>
      </div>
    </footer>
  );
}
