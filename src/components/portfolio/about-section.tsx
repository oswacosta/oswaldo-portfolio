import { SectionTitle } from "./section-title";

export function AboutSection() {
  return (
    <section id="about" className="max-w-3xl mx-auto">
      <SectionTitle>sobre-mi</SectionTitle>
      <div className="font-code text-foreground/80 space-y-4 text-base md:text-lg text-center">
        <p>
          ¡Hola! Soy Oswaldo. Mi camino en el desarrollo web comenzó por la
          curiosidad de entender cómo funciona internet y se convirtió en la
          pasión de construirlo. Como Desarrollador Junior, me enfoco en
          escribir código limpio, eficiente y, sobre todo, resolutivo.
        </p>
        <p>
          No solo busco escribir líneas de código; busco optimizar procesos y
          mejorar la experiencia del usuario final. Mi stack principal incluye
          JavaScript (ES6+), HTML5, CSS3 y gestión de bases de datos tanto SQL
          como NoSQL.
        </p>
      </div>
    </section>
  );
}
