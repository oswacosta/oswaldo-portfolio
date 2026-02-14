import Image from "next/image";
import { Github, ExternalLink } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "./section-title";
import { projects } from "@/lib/data";
import { placeholderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";

export function ProjectsSection() {
  return (
    <section id="projects" className="w-full">
      <SectionTitle>proyectos-destacados</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project: any) => {
          const projectImage = placeholderImages.find(
            (img) => img.id === project.imageId
          );
          return (
            <Card
              key={project.title}
              className="bg-card border-border/50 hover:border-accent/70 transition-all duration-300 flex flex-col"
            >
              <CardHeader>
                {projectImage && (
                  <div className="mb-4 overflow-hidden rounded-lg">
                    <Image
                      src={projectImage.imageUrl}
                      alt={projectImage.description}
                      width={600}
                      height={400}
                      className="object-cover w-full h-48 transform hover:scale-105 transition-transform duration-300"
                      data-ai-hint={projectImage.imageHint}
                    />
                  </div>
                )}
                <CardTitle className="font-headline text-primary">
                  {project.title}
                </CardTitle>
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.stack.map((tech) => (
                    <Badge key={tech} variant="secondary" className="font-code bg-secondary/50 text-secondary-foreground/80">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardHeader>
              <CardContent className="flex-grow font-code text-foreground/80 text-sm space-y-4">
                 <p>{project.description}</p>
                 <p><span className="text-primary font-medium">Logro técnico:</span> {project.achievement}</p>
              </CardContent>
              <CardFooter className="flex items-center gap-2">
                {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="w-full">
                        <Button className="w-full">
                            <ExternalLink /> Ver Demo
                        </Button>
                    </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  <Button variant="outline" className="w-full border-primary/50 text-primary hover:bg-primary/10 hover:text-primary">
                    <Github /> GitHub
                  </Button>
                </a>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
