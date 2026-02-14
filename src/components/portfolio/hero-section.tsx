"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Download, Eye } from "lucide-react";
import { TypingEffect } from "./typing-effect";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section className="relative py-24 md:py-32 flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-background z-0">
             <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-transparent"></div>
        </div>
      
      <div className="relative z-10 flex flex-col items-center gap-8 px-4">
        
        <div className="flex flex-col items-center gap-2">
            <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary via-primary/80 to-primary">
            Oswaldo Acosta
            </h1>
            <p className="text-xl md:text-2xl text-foreground/80 font-medium">Desarrollador Web Jr</p>
        </div>
        
        <TypingEffect
          text="Transformando ideas en aplicaciones funcionales y escalables."
          className="font-code text-base md:text-lg text-accent h-6"
        />

        <div className="flex flex-col sm:flex-row items-center gap-4 mt-8">
            <Link href="#projects" className={cn(buttonVariants({ size: 'lg' }), "bg-primary hover:bg-primary/90 text-primary-foreground")}>
                <Eye className="mr-2 h-4 w-4" /> Ver Proyectos
            </Link>
            <a href="/cv.pdf" target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), "border-accent text-accent hover:bg-accent hover:text-accent-foreground")}>
                <Download className="mr-2 h-4 w-4" /> Descargar CV
            </a>
        </div>
      </div>
    </section>
  );
}
