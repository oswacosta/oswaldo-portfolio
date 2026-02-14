import { techStack } from "@/lib/data";
import { SectionTitle } from "./section-title";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function TechStackSection() {
  return (
    <section id="tech-stack" className="w-full">
      <SectionTitle>tech-stack</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {techStack.map((category) => (
          <Card key={category.name} className="bg-card border-border/50 text-center">
            <CardHeader>
              <CardTitle className="font-headline text-xl text-primary">{category.name}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap justify-center gap-4">
              {category.technologies.map((tech) => (
                <div key={tech.name} className="flex flex-col items-center gap-2 p-2 rounded-lg hover:bg-secondary/50 w-24 transition-colors">
                  <tech.icon className="w-8 h-8 text-accent" />
                  <span className="font-code text-sm text-foreground/80">{tech.name}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
